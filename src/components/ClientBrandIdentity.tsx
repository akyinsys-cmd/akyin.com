import { AKYIN_CLIENTS } from '../data/clientsData';

const BRAND_DESIGNS: Record<string, { mark: string; accent: string; background: string; motif: string }> = {
  biznxt: { mark: 'B', accent: '#245B50', background: '#EAF3EF', motif: 'M12 4 20 8v8l-8 4-8-4V8z M8 10h8 M8 14h5' },
  kartigo: { mark: 'K', accent: '#D06B36', background: '#FFF0E8', motif: 'M5 7h14l-2 10H7z M8 7l2-3h4l2 3 M9 11h6' },
  'thrift-store': { mark: 'T', accent: '#5D6255', background: '#F1F1E9', motif: 'M5 8h14l-2 11H7z M9 8a3 3 0 0 1 6 0 M9 12h6' },
  'budget-bazaar': { mark: 'BB', accent: '#B66A24', background: '#FFF4E5', motif: 'M4 8h16v11H4z M7 8l2-4h6l2 4 M8 12h8 M8 15h5' },
  aicalc: { mark: 'AI', accent: '#315F9B', background: '#EAF1FB', motif: 'M12 3v18 M3 12h18 M6 6l12 12 M18 6 6 18' },
  autoclub: { mark: 'A', accent: '#34495E', background: '#EDF1F4', motif: 'M4 15l2-6h12l2 6 M6 15v3h2v-3 M16 15v3h2v-3 M8 12h8' },
  'arosco-ventures': { mark: 'AV', accent: '#526D82', background: '#EEF3F6', motif: 'M4 18 12 4l8 14z M8 13h8' },
  'mei-cosmetics': { mark: 'M', accent: '#A45B77', background: '#F8EDF2', motif: 'M5 18V6l7 8 7-8v12 M8 18h8' },
  'krutika-cosmetics': { mark: 'K', accent: '#9B6D42', background: '#F6F0E7', motif: 'M6 19V5 M18 5 7 13 M11 11l7 8 M13 5h5v5' },
  'nyika-traders': { mark: 'N', accent: '#3E7668', background: '#EAF3F0', motif: 'M5 18V6l14 12V6' },
  'ns-traders': { mark: 'NS', accent: '#596B8C', background: '#EEF0F7', motif: 'M5 17c0-3 2-4 7-5s7-2 7-5 M5 7c0 3 2 4 7 5s7 2 7 5' },
};

export function ClientBrandIdentity({ clientId, compact = false }: { clientId: string; compact?: boolean }) {
  const client = AKYIN_CLIENTS.find((item) => item.id === clientId);
  if (!client) return null;
  const design = BRAND_DESIGNS[clientId] || {
    mark: client.name.slice(0, 2).toUpperCase(),
    accent: '#596579',
    background: '#EEF1F5',
    motif: 'M4 6h16v12H4z M8 10h8 M8 14h5',
  };

  return (
    <div className={`flex items-center gap-3 min-w-0 ${compact ? '' : 'py-1'}`} aria-label={`${client.name} concept brand identity`}>
      <span
        className={`shrink-0 rounded-2xl flex items-center justify-center border border-white/80 shadow-sm ${compact ? 'w-11 h-11' : 'w-14 h-14'}`}
        style={{ background: design.background, color: design.accent }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" className={compact ? 'w-7 h-7' : 'w-9 h-9'} fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round">
          <path d={design.motif} />
        </svg>
      </span>
      <span className="min-w-0 flex flex-col">
        <svg role="img" aria-label={`${client.name} concept wordmark`} viewBox={`0 0 ${Math.max(120, client.name.length * 11)} 30`} className="h-7 max-w-full" preserveAspectRatio="xMinYMid meet">
          <title>{client.name} — concept wordmark</title>
          <text x="1" y="21" fill="#20242B" fontSize="17" fontWeight="650" letterSpacing="-0.4" fontFamily="Inter, Arial, sans-serif">{client.name}</text>
        </svg>
        {!compact && <span className="block text-[10px] uppercase tracking-[0.13em] text-[#86868B] mt-0.5">Original concept identity · not an official trademark</span>}
      </span>
    </div>
  );
}
