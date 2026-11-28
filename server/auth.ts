import crypto from 'crypto';
import type { NextFunction, Request, Response } from 'express';
import { PublicSuiteUser, SessionRecord, SuiteDatabase, SuiteUser, UserRole } from './types';

const SESSION_TTL_MS = 8 * 60 * 60 * 1000; // 8 hours max lifetime
const SCRYPT_KEYLEN = 64;

const COMMON_WEAK_PASSWORDS = new Set([
  'password',
  'password123',
  'admin123',
  'admin@123',
  'welcome123',
  'qwerty123',
  '12345678',
  '123456789',
  'akyin1234',
  'letmein123',
  'changeme1',
]);

export function validatePasswordStrength(
  password: string,
  email?: string
): { valid: boolean; message?: string } {
  if (typeof password !== 'string') {
    return { valid: false, message: 'Password is required.' };
  }
  if (password.length < 8 || password.length > 128) {
    return { valid: false, message: 'Password must be between 8 and 128 characters.' };
  }
  if (!/[a-z]/.test(password) || !/[A-Z]/.test(password) || !/[0-9]/.test(password) || !/[^A-Za-z0-9]/.test(password)) {
    return {
      valid: false,
      message:
        'Password must include at least one uppercase letter, one lowercase letter, one number, and one special character.',
    };
  }
  const lower = password.toLowerCase();
  if (COMMON_WEAK_PASSWORDS.has(lower)) {
    return { valid: false, message: 'Please choose a stronger, non-common password.' };
  }
  if (email) {
    const localPart = email.split('@')[0]?.trim().toLowerCase();
    if (localPart && localPart.length >= 3 && lower.includes(localPart)) {
      return { valid: false, message: 'Password must not contain your email address.' };
    }
  }
  return { valid: true };
}

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, SCRYPT_KEYLEN).toString('hex');
  return `scrypt$${salt}$${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const parts = storedHash.split('$');
  if (parts.length !== 3 || parts[0] !== 'scrypt') return false;
  const [, salt, expectedHex] = parts;
  if (!salt || !expectedHex) return false;
  try {
    const derived = crypto.scryptSync(password, salt, SCRYPT_KEYLEN);
    const expected = Buffer.from(expectedHex, 'hex');
    if (derived.length !== expected.length) return false;
    return crypto.timingSafeEqual(derived, expected);
  } catch {
    return false;
  }
}

export function hashSessionToken(rawToken: string): string {
  return crypto.createHash('sha256').update(rawToken).digest('hex');
}

export function toPublicUser(user: SuiteUser): PublicSuiteUser {
  const { passwordHash: _ignored, ...safe } = user;
  return safe;
}

// ===========================================================================
// Brute-Force & Progressive Delay / Account Lockout Tracker
// ===========================================================================
interface LoginFailureState {
  failures: number;
  firstFailureAt: number;
  nextAllowedAt: number;
  lockedUntil: number;
}

const LOGIN_WINDOW_MS = 15 * 60 * 1000;
const LOGIN_LOCKOUT_MS = 15 * 60 * 1000;
const MAX_LOGIN_FAILURES = 5;
const loginFailureMap = new Map<string, LoginFailureState>();

function pruneLoginFailures(now: number): void {
  if (loginFailureMap.size <= 500) return;
  for (const [k, st] of loginFailureMap.entries()) {
    if (st.lockedUntil <= now && now - st.firstFailureAt > LOGIN_WINDOW_MS) {
      loginFailureMap.delete(k);
    }
  }
}

function getThrottleKeys(ip: string, email: string): string[] {
  const cleanIp = ip || 'unknown';
  const cleanEmail = (email || '').trim().toLowerCase() || 'anonymous';
  return [`acct:${cleanEmail}`, `ipacct:${cleanIp}|${cleanEmail}`];
}

export function checkLoginThrottle(
  ip: string,
  email: string
): { allowed: true } | { allowed: false; retryAfterSec: number; reason: string; locked: boolean } {
  const now = Date.now();
  for (const key of getThrottleKeys(ip, email)) {
    const st = loginFailureMap.get(key);
    if (!st) continue;
    if (st.lockedUntil > now) {
      return {
        allowed: false,
        retryAfterSec: Math.max(1, Math.ceil((st.lockedUntil - now) / 1000)),
        reason: 'Account temporarily locked due to repeated failed sign-in attempts. Try again later.',
        locked: true,
      };
    }
    if (now - st.firstFailureAt > LOGIN_WINDOW_MS) {
      loginFailureMap.delete(key);
      continue;
    }
    if (st.nextAllowedAt > now) {
      return {
        allowed: false,
        retryAfterSec: Math.max(1, Math.ceil((st.nextAllowedAt - now) / 1000)),
        reason: 'Please wait briefly before attempting another sign-in.',
        locked: false,
      };
    }
  }
  return { allowed: true };
}

export function recordLoginFailure(
  ip: string,
  email: string
): { failures: number; lockedNow: boolean } {
  const now = Date.now();
  pruneLoginFailures(now);
  let maxFailures = 0;
  let lockedNow = false;

  for (const key of getThrottleKeys(ip, email)) {
    const prev = loginFailureMap.get(key);
    const activeWindow = prev && now - prev.firstFailureAt <= LOGIN_WINDOW_MS;
    const failures = activeWindow ? prev.failures + 1 : 1;
    const firstFailureAt = activeWindow ? prev.firstFailureAt : now;
    const isLocked = failures >= MAX_LOGIN_FAILURES;
    // Progressive backoff after 2nd failure: 2s, 4s, 8s; lockout at 5th failure for 15 minutes
    const backoffMs = failures >= 3 ? Math.min(10_000, 1000 * 2 ** (failures - 2)) : 0;

    loginFailureMap.set(key, {
      failures,
      firstFailureAt,
      nextAllowedAt: now + backoffMs,
      lockedUntil: isLocked ? now + LOGIN_LOCKOUT_MS : 0,
    });

    if (failures > maxFailures) maxFailures = failures;
    if (isLocked) lockedNow = true;
  }

  return { failures: maxFailures, lockedNow };
}

export function clearLoginFailures(ip: string, email: string): void {
  for (const key of getThrottleKeys(ip, email)) {
    loginFailureMap.delete(key);
  }
}

export function clearAllLoginFailuresForTests(): void {
  loginFailureMap.clear();
}

// ===========================================================================
// RBAC & Record-Level Ownership Helpers
// ===========================================================================
export type AdminResource =
  | 'overview'
  | 'leads'
  | 'clients'
  | 'services'
  | 'quotations'
  | 'appointments'
  | 'payments'
  | 'reports'
  | 'marketing_tools'
  | 'website_settings'
  | 'social_media'
  | 'users'
  | 'security_audit';

const ROLE_PERMISSIONS: Record<UserRole, Set<AdminResource>> = {
  'Super Admin': new Set<AdminResource>([
    'overview',
    'leads',
    'clients',
    'services',
    'quotations',
    'appointments',
    'payments',
    'reports',
    'marketing_tools',
    'website_settings',
    'social_media',
    'users',
    'security_audit',
  ]),
  'Sales Manager': new Set<AdminResource>([
    'overview',
    'leads',
    'clients',
    'services',
    'quotations',
    'appointments',
    'marketing_tools',
  ]),
  'Finance Manager': new Set<AdminResource>([
    'overview',
    'clients',
    'services',
    'quotations',
    'payments',
    'reports',
  ]),
  Staff: new Set<AdminResource>(['overview', 'leads', 'clients', 'appointments']),
};

export function hasPermission(role: UserRole, resource: AdminResource): boolean {
  return ROLE_PERMISSIONS[role]?.has(resource) ?? false;
}

export function isLeadSupervisorRole(role: UserRole): boolean {
  return role === 'Super Admin' || role === 'Sales Manager';
}

export function canAccessLeadRecord(
  user: PublicSuiteUser,
  lead: { assignedToUserId?: string; createdByUserId?: string }
): boolean {
  if (isLeadSupervisorRole(user.role)) return true;
  return lead.assignedToUserId === user.id || lead.createdByUserId === user.id;
}

export function canAccessAppointmentRecord(
  user: PublicSuiteUser,
  appt: { createdByUserId?: string }
): boolean {
  if (isLeadSupervisorRole(user.role)) return true;
  return appt.createdByUserId === user.id;
}

export function canManageScheduleSettings(role: UserRole): boolean {
  return role === 'Super Admin' || role === 'Sales Manager';
}

export function canAccessClientRecord(
  user: PublicSuiteUser,
  client: { createdByUserId?: string; email?: string; phone?: string; showInTicker?: boolean }
): boolean {
  if (user.role === 'Super Admin' || user.role === 'Sales Manager' || user.role === 'Finance Manager') {
    return true;
  }
  if (client.createdByUserId && client.createdByUserId === user.id) {
    return true;
  }
  // Seeded public brand showcase entries contain no private PII and have no owner restriction for viewing
  return Boolean(client.showInTicker && !client.email && !client.phone && !client.createdByUserId);
}

export function canModifyClientRecord(
  user: PublicSuiteUser,
  client: { createdByUserId?: string }
): boolean {
  if (user.role === 'Super Admin' || user.role === 'Sales Manager' || user.role === 'Finance Manager') {
    return true;
  }
  return Boolean(client.createdByUserId && client.createdByUserId === user.id);
}

export function revokeUserSessions(
  db: SuiteDatabase,
  userId: string,
  exceptTokenHash?: string
): number {
  const before = (db.sessions || []).length;
  db.sessions = (db.sessions || []).filter(
    (s) => s.userId !== userId || (exceptTokenHash ? s.tokenHash === exceptTokenHash : false)
  );
  return before - db.sessions.length;
}

export function createSessionForUser(
  db: SuiteDatabase,
  user: SuiteUser
): { rawToken: string; session: SessionRecord } {
  const now = Date.now();
  // Prune expired sessions
  db.sessions = (db.sessions || []).filter((s) => Date.parse(s.expiresAt) > now);

  const rawToken = `aky_${crypto.randomBytes(32).toString('hex')}`;
  const session: SessionRecord = {
    tokenHash: hashSessionToken(rawToken),
    userId: user.id,
    role: user.role,
    name: user.name,
    email: user.email,
    createdAt: new Date(now).toISOString(),
    expiresAt: new Date(now + SESSION_TTL_MS).toISOString(),
  };
  db.sessions.push(session);
  user.lastLoginAt = new Date(now).toISOString();
  return { rawToken, session };
}

export interface AuthenticatedRequest extends Request {
  suiteUser?: PublicSuiteUser;
  suiteTokenHash?: string;
}

export function extractBearerToken(req: Request): string {
  const authHeader = String(req.headers.authorization || '').trim();
  if (!authHeader.toLowerCase().startsWith('bearer ')) return '';
  return authHeader.slice(7).trim();
}

export function makeAuthMiddleware(readDbFn: () => SuiteDatabase) {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    const rawToken = extractBearerToken(req);
    if (!rawToken || !rawToken.startsWith('aky_') || rawToken.length < 36) {
      res.status(401).json({
        error: 'Authentication required. Sign in at /admin to continue.',
        code: 'AUTH_REQUIRED',
      });
      return;
    }

    const tokenHash = hashSessionToken(rawToken);
    const db = readDbFn();
    const now = Date.now();
    const session = (db.sessions || []).find(
      (s) => s.tokenHash === tokenHash && Date.parse(s.expiresAt) > now
    );
    if (!session) {
      res.status(401).json({
        error: 'Session expired or invalid. Please sign in again.',
        code: 'SESSION_INVALID',
      });
      return;
    }

    const user = (db.users || []).find((u) => u.id === session.userId && u.active);
    if (!user) {
      res.status(403).json({
        error: 'User account is inactive or no longer exists.',
        code: 'ACCOUNT_DISABLED',
      });
      return;
    }

    if (user.passwordChangedAt) {
      const pwChangedMs = Date.parse(user.passwordChangedAt);
      const sessionCreatedMs = Date.parse(session.createdAt);
      if (Number.isFinite(pwChangedMs) && Number.isFinite(sessionCreatedMs) && sessionCreatedMs < pwChangedMs) {
        res.status(401).json({
          error: 'Session invalidated due to password change. Please sign in again.',
          code: 'SESSION_INVALID',
        });
        return;
      }
    }

    req.suiteUser = toPublicUser(user);
    req.suiteTokenHash = tokenHash;
    next();
  };
}

export function requirePermission(resource: AdminResource) {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    if (!req.suiteUser) {
      res.status(401).json({ error: 'Authentication required.', code: 'AUTH_REQUIRED' });
      return;
    }
    if (!hasPermission(req.suiteUser.role, resource)) {
      res.status(403).json({
        error: `Role '${req.suiteUser.role}' does not have permission for '${resource}'.`,
        code: 'FORBIDDEN_ROLE',
      });
      return;
    }
    next();
  };
}

export function requireRole(allowedRoles: UserRole[]) {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    if (!req.suiteUser) {
      res.status(401).json({ error: 'Authentication required.', code: 'AUTH_REQUIRED' });
      return;
    }
    if (!allowedRoles.includes(req.suiteUser.role)) {
      res.status(403).json({
        error: `This action requires one of: ${allowedRoles.join(', ')}.`,
        code: 'FORBIDDEN_ROLE',
      });
      return;
    }
    next();
  };
}
