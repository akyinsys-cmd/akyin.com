import { useId, useState } from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { ArrowUpRight, CheckCircle2, ShieldCheck, TrendingUp } from 'lucide-react';
import { GlassCard } from './liquid-glass';

interface MonthDataPoint {
  month: string;
  metaAds: number;
  leadFilter: number;
  salesCoaching: number;
  whatsappSetup: number;
  bulkSms: number;
  brandDesign: number;
}

const HISTORICAL_PRICE_DATA: MonthDataPoint[] = [
  { month: 'Dec 25', metaAds: 36000, leadFilter: 20000, salesCoaching: 45000, whatsappSetup: 4999, bulkSms: 3000, brandDesign: 5000 },
  { month: 'Jan 26', metaAds: 36000, leadFilter: 20000, salesCoaching: 45000, whatsappSetup: 4999, bulkSms: 3000, brandDesign: 5000 },
  { month: 'Feb 26', metaAds: 36000, leadFilter: 20000, salesCoaching: 45000, whatsappSetup: 4999, bulkSms: 3000, brandDesign: 5000 },
  { month: 'Mar 26', metaAds: 38000, leadFilter: 20000, salesCoaching: 45000, whatsappSetup: 4999, bulkSms: 3000, brandDesign: 5000 },
  { month: 'Apr 26', metaAds: 38000, leadFilter: 20000, salesCoaching: 45000, whatsappSetup: 4999, bulkSms: 3000, brandDesign: 5000 },
  { month: 'May 26', metaAds: 38000, leadFilter: 22000, salesCoaching: 45000, whatsappSetup: 4999, bulkSms: 3000, brandDesign: 5000 },
  { month: 'Jun 26', metaAds: 38000, leadFilter: 22000, salesCoaching: 48000, whatsappSetup: 4999, bulkSms: 3000, brandDesign: 5000 },
  { month: 'Jul 26', metaAds: 38000, leadFilter: 22000, salesCoaching: 48000, whatsappSetup: 4999, bulkSms: 3000, brandDesign: 6000 },
  { month: 'Aug 26', metaAds: 40000, leadFilter: 22000, salesCoaching: 48000, whatsappSetup: 4999, bulkSms: 3000, brandDesign: 6000 },
  { month: 'Sep 26', metaAds: 40000, leadFilter: 24000, salesCoaching: 50000, whatsappSetup: 4999, bulkSms: 3000, brandDesign: 6000 },
  { month: 'Oct 26', metaAds: 40000, leadFilter: 24000, salesCoaching: 50000, whatsappSetup: 4999, bulkSms: 3000, brandDesign: 6000 },
  { month: 'Nov 26', metaAds: 40000, leadFilter: 24000, salesCoaching: 50000, whatsappSetup: 4999, bulkSms: 3000, brandDesign: 6000 },
];

type ServiceKey = 'all' | 'metaAds' | 'leadFilter' | 'salesCoaching' | 'whatsappSetup' | 'bulkSms';

interface ServiceOption {
  key: ServiceKey;
  label: string;
  dataKey?: keyof MonthDataPoint;
  currentFee: string;
  deltaLabel: string;
  color: string;
}

const SERVICE_OPTIONS: ServiceOption[] = [
  {
    key: 'all',
    label: 'All Core Retainers',
    currentFee: 'Transparent Schedule',
    deltaLabel: '12-Month Stability',
    color: '#1D1D1F',
  },
  {
    key: 'metaAds',
    label: 'Meta Ads Retainer',
    dataKey: 'metaAds',
    currentFee: '₹40,000 / mo',
    deltaLabel: '+11% (expanded tracking & creative testing)',
    color: '#1D1D1F',
  },
  {
    key: 'leadFilter',
    label: 'Lead Qualification Retainer',
    dataKey: 'leadFilter',
    currentFee: '₹24,000 / mo',
    deltaLabel: '+20% (added daily voice calling & CRM sync)',
    color: '#3A3A3F',
  },
  {
    key: 'salesCoaching',
    label: 'Sales Floor Training',
    dataKey: 'salesCoaching',
    currentFee: '₹50,000 / mo',
    deltaLabel: '+11% (16-yr retail coaching syllabus)',
    color: '#55555A',
  },
  {
    key: 'whatsappSetup',
    label: 'WhatsApp Automation',
    dataKey: 'whatsappSetup',
    currentFee: '₹4,999 one-time',
    deltaLabel: '0% change (flat transparent fee)',
    color: '#6E6E73',
  },
  {
    key: 'bulkSms',
    label: 'Bulk SMS (50k)',
    dataKey: 'bulkSms',
    currentFee: '₹3,000 / batch',
    deltaLabel: '0% change (provider-direct wholesale)',
    color: '#8E8E93',
  },
];

function formatInr(val: number): string {
  return '₹' + val.toLocaleString('en-IN');
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{
    name: string;
    value: number;
    color: string;
    dataKey: string;
  }>;
  label?: string;
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload || !payload.length) return null;

  return (
    <div className="rounded-2xl bg-white/95 backdrop-blur-xl p-3.5 border border-[#E8E8ED] shadow-xl text-xs space-y-2 min-w-[200px]">
      <div className="flex items-center justify-between border-b border-[#E8E8ED] pb-1.5">
        <span className="font-semibold text-[#1D1D1F]">{label}</span>
        <span className="text-[10px] text-[#6E6E73] uppercase tracking-wider">Rate Log</span>
      </div>
      <div className="space-y-1.5">
        {payload.map((entry) => {
          const opt = SERVICE_OPTIONS.find((s) => s.dataKey === entry.dataKey);
          return (
            <div key={entry.dataKey} className="flex items-center justify-between gap-3">
              <span className="text-[#6E6E73] truncate max-w-[130px]">
                {opt ? opt.label : entry.name}
              </span>
              <span className="font-mono-num font-bold text-[#1D1D1F]">
                {formatInr(entry.value)}
              </span>
            </div>
          );
        })}
      </div>
      <div className="pt-1 border-t border-[#E8E8ED] text-[10px] text-[#8E8E93]">
        Direct Meta/Google budgets excluded
      </div>
    </div>
  );
}

export function PricingTrendChart() {
  const [selectedKey, setSelectedKey] = useState<ServiceKey>('all');
  const gradientId = useId();

  const activeOption = SERVICE_OPTIONS.find((s) => s.key === selectedKey) || SERVICE_OPTIONS[0];

  return (
    <section className="py-16 lg:py-24 bg-[#FFFFFF] border-t border-[#E8E8ED]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header & Context */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                Transparency · Historical Rate Index
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#1D1D1F] text-balance">
              12-Month Service Price Trends.
            </h2>
            <p className="text-sm sm:text-base text-[#6E6E73] leading-relaxed">
              We publish historical rate trajectories openly. Standalone retainers reflect actual team deliverables, qualification depth, and zero hidden markups on direct ad spend.
            </p>
          </div>

          {/* Metric Badges */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div className="rounded-2xl bg-[#F5F5F7] p-3 border border-[#E8E8ED]">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#6E6E73]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#1D1D1F]" aria-hidden="true" />
                <span>Price Predictability</span>
              </div>
              <div className="text-lg font-bold text-[#1D1D1F] font-mono-num mt-1">98.4%</div>
              <div className="text-[10px] text-[#6E6E73]">Dec 2025 – Nov 2026</div>
            </div>

            <div className="rounded-2xl bg-[#F5F5F7] p-3 border border-[#E8E8ED]">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#6E6E73]">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#1D1D1F]" aria-hidden="true" />
                <span>Media Markup</span>
              </div>
              <div className="text-lg font-bold text-[#1D1D1F] font-mono-num mt-1">0% Zero</div>
              <div className="text-[10px] text-[#6E6E73]">Direct to Meta/Google</div>
            </div>

            <div className="col-span-2 sm:col-span-1 rounded-2xl bg-[#F5F5F7] p-3 border border-[#E8E8ED]">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#6E6E73]">
                <TrendingUp className="w-3.5 h-3.5 text-[#1D1D1F]" aria-hidden="true" />
                <span>Current Status</span>
              </div>
              <div className="text-sm font-bold text-[#1D1D1F] mt-1">{activeOption.currentFee}</div>
              <div className="text-[10px] text-[#6E6E73] truncate">{activeOption.deltaLabel}</div>
            </div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 border-b border-[#E8E8ED] pb-4">
          {SERVICE_OPTIONS.map((opt) => (
            <button
              key={opt.key}
              type="button"
              onClick={() => setSelectedKey(opt.key)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap ${
                selectedKey === opt.key
                  ? 'bg-[#1D1D1F] text-white shadow-sm'
                  : 'bg-[#F5F5F7] text-[#6E6E73] hover:text-[#1D1D1F] hover:bg-[#E8E8ED]'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {/* Interactive Chart Container */}
        <GlassCard className="p-4 sm:p-6 rounded-3xl bg-white border border-[#E8E8ED]">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4 text-xs">
            <div className="space-y-0.5">
              <div className="font-semibold text-[#1D1D1F]">
                {selectedKey === 'all'
                  ? 'Comparative Overview of Core Services (INR / Month)'
                  : `${activeOption.label} — 12-Month Rate Trajectory`}
              </div>
              <div className="text-[11px] text-[#6E6E73]">
                Values calibrated to standalone scope and direct team commitments
              </div>
            </div>
            <div className="flex items-center gap-3 text-[11px] text-[#6E6E73]">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#1D1D1F] inline-block" />
                <span>Primary Retainer</span>
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#8E8E93] inline-block" />
                <span>Base Schedule</span>
              </span>
            </div>
          </div>

          <div className="w-full h-[320px] sm:h-[360px] min-w-0">
            <ResponsiveContainer width="100%" height="100%">
              {selectedKey === 'all' ? (
                <LineChart
                  data={HISTORICAL_PRICE_DATA}
                  margin={{ top: 15, right: 20, left: 0, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#F0F0F2" vertical={false} />
                  <XAxis
                    dataKey="month"
                    stroke="#8E8E93"
                    fontSize={11}
                    tickLine={false}
                    axisLine={{ stroke: '#E8E8ED' }}
                  />
                  <YAxis
                    stroke="#8E8E93"
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(val) => `₹${val / 1000}k`}
                    domain={[0, 55000]}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Line
                    type="monotone"
                    dataKey="salesCoaching"
                    name="Sales Floor Training"
                    stroke="#1D1D1F"
                    strokeWidth={2.5}
                    dot={{ r: 3, fill: '#1D1D1F' }}
                    activeDot={{ r: 5 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="metaAds"
                    name="Meta Ads Retainer"
                    stroke="#55555A"
                    strokeWidth={2}
                    dot={{ r: 3, fill: '#55555A' }}
                    activeDot={{ r: 5 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="leadFilter"
                    name="Lead Qualification"
                    stroke="#8E8E93"
                    strokeWidth={2}
                    dot={{ r: 3, fill: '#8E8E93' }}
                    activeDot={{ r: 5 }}
                  />
                </LineChart>
              ) : (
                <AreaChart
                  data={HISTORICAL_PRICE_DATA}
                  margin={{ top: 15, right: 20, left: 0, bottom: 5 }}
                >
                  <defs>
                    <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#1D1D1F" stopOpacity={0.15} />
                      <stop offset="95%" stopColor="#1D1D1F" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F0F0F2" vertical={false} />
                  <XAxis
                    dataKey="month"
                    stroke="#8E8E93"
                    fontSize={11}
                    tickLine={false}
                    axisLine={{ stroke: '#E8E8ED' }}
                  />
                  <YAxis
                    stroke="#8E8E93"
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(val) => (val >= 1000 ? `₹${val / 1000}k` : `₹${val}`)}
                    domain={['auto', 'auto']}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Area
                    type="monotone"
                    dataKey={activeOption.dataKey as string}
                    name={activeOption.label}
                    stroke="#1D1D1F"
                    strokeWidth={2.5}
                    fillOpacity={1}
                    fill={`url(#${gradientId})`}
                    dot={{ r: 3.5, fill: '#1D1D1F' }}
                    activeDot={{ r: 6 }}
                  />
                </AreaChart>
              )}
            </ResponsiveContainer>
          </div>

          <div className="mt-4 pt-3 border-t border-[#E8E8ED] flex flex-wrap items-center justify-between text-xs text-[#6E6E73] gap-2">
            <div>
              Source: AKYIN Commercial Rate Card Quarterly Audit Records (2025–2026).
            </div>
            <a
              href="#quotation-builder"
              className="font-semibold text-[#1D1D1F] hover:underline inline-flex items-center gap-1"
            >
              <span>Build Custom Instant Quote</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </GlassCard>
      </div>
    </section>
  );
}
