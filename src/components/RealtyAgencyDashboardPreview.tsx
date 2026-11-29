import { useMemo, useState } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  ArrowDownToLine,
  BarChart3,
  CalendarCheck2,
  Check,
  ChevronRight,
  Clock3,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { useMarket } from '../context/MarketContext';
import { EditorialReveal } from './EditorialReveal';
import { GlassPanel } from './liquid-glass';
import { RealtyAgentModal, SampleAgentProfile } from './RealtyAgentModal';

interface WeeklySamplePoint {
  week: string;
  newLeads: number;
  qualifiedLeads: number;
  viewingRequests: number;
}

interface ChannelSamplePoint {
  channel: string;
  newLeads: number;
  viewingRequests: number;
}

interface SampleLeadHistoryRow {
  leadId: string;
  capturedDate: string;
  sourceChannel: string;
  propertyCategory: string;
  budgetBand: string;
  branchDesk: string;
  advisor: string;
  stage: string;
  callbackSla: string;
  viewingStatus: string;
}

const INDIA_WEEKLY_SAMPLE: WeeklySamplePoint[] = [
  { week: 'Week 01', newLeads: 96, qualifiedLeads: 54, viewingRequests: 24 },
  { week: 'Week 02', newLeads: 118, qualifiedLeads: 68, viewingRequests: 31 },
  { week: 'Week 03', newLeads: 134, qualifiedLeads: 79, viewingRequests: 38 },
  { week: 'Week 04', newLeads: 149, qualifiedLeads: 91, viewingRequests: 43 },
  { week: 'Week 05', newLeads: 168, qualifiedLeads: 102, viewingRequests: 49 },
  { week: 'Week 06', newLeads: 184, qualifiedLeads: 116, viewingRequests: 56 },
];

const UAE_WEEKLY_SAMPLE: WeeklySamplePoint[] = [
  { week: 'Week 01', newLeads: 74, qualifiedLeads: 44, viewingRequests: 20 },
  { week: 'Week 02', newLeads: 89, qualifiedLeads: 55, viewingRequests: 26 },
  { week: 'Week 03', newLeads: 104, qualifiedLeads: 64, viewingRequests: 32 },
  { week: 'Week 04', newLeads: 118, qualifiedLeads: 73, viewingRequests: 37 },
  { week: 'Week 05', newLeads: 129, qualifiedLeads: 84, viewingRequests: 43 },
  { week: 'Week 06', newLeads: 142, qualifiedLeads: 94, viewingRequests: 48 },
];

const INDIA_CHANNEL_SAMPLE: ChannelSamplePoint[] = [
  { channel: 'Meta Lead Ads', newLeads: 84, viewingRequests: 23 },
  { channel: 'Google Search', newLeads: 58, viewingRequests: 20 },
  { channel: 'WhatsApp Desk', newLeads: 28, viewingRequests: 9 },
  { channel: 'Portal Feeds', newLeads: 14, viewingRequests: 4 },
];

const UAE_CHANNEL_SAMPLE: ChannelSamplePoint[] = [
  { channel: 'Meta Lead Ads', newLeads: 62, viewingRequests: 19 },
  { channel: 'Google Search', newLeads: 48, viewingRequests: 17 },
  { channel: 'WhatsApp Desk', newLeads: 21, viewingRequests: 8 },
  { channel: 'Portal Feeds', newLeads: 11, viewingRequests: 4 },
];

const INDIA_AGENTS: SampleAgentProfile[] = [
  {
    id: 'agent-in-arjun',
    name: 'Arjun Deshmukh',
    role: 'Senior Property Advisor',
    branch: 'Bengaluru South & Whitefield Desk',
    market: 'INDIA',
    specialization: '3BHK Apartments & RERA Launches',
    totalViewingsManaged: 42,
    averageConversionTime: '3.8 days',
    medianFirstTouch: '9 min',
    shortlistApprovalRate: '88%',
    weeklyViewings: [
      { label: 'W1', viewings: 5, handovers: 9 },
      { label: 'W2', viewings: 6, handovers: 11 },
      { label: 'W3', viewings: 7, handovers: 12 },
      { label: 'W4', viewings: 8, handovers: 13 },
      { label: 'W5', viewings: 7, handovers: 12 },
      { label: 'W6', viewings: 9, handovers: 15 },
    ],
    stageTimingHours: [
      { label: 'Intake', hours: 0.2 },
      { label: 'First Call', hours: 1.4 },
      { label: 'Qualify', hours: 8.5 },
      { label: 'Shortlist', hours: 18 },
      { label: 'Viewing', hours: 63 },
    ],
  },
  {
    id: 'agent-in-meera',
    name: 'Meera Kulkarni',
    role: 'Lead Investment Consultant',
    branch: 'Mumbai MMR & Thane Launch Desk',
    market: 'INDIA',
    specialization: 'New Developments & Resale Villas',
    totalViewingsManaged: 36,
    averageConversionTime: '4.4 days',
    medianFirstTouch: '11 min',
    shortlistApprovalRate: '84%',
    weeklyViewings: [
      { label: 'W1', viewings: 4, handovers: 8 },
      { label: 'W2', viewings: 5, handovers: 9 },
      { label: 'W3', viewings: 6, handovers: 11 },
      { label: 'W4', viewings: 6, handovers: 11 },
      { label: 'W5', viewings: 7, handovers: 12 },
      { label: 'W6', viewings: 8, handovers: 14 },
    ],
    stageTimingHours: [
      { label: 'Intake', hours: 0.2 },
      { label: 'First Call', hours: 1.8 },
      { label: 'Qualify', hours: 11 },
      { label: 'Shortlist', hours: 22 },
      { label: 'Viewing', hours: 70 },
    ],
  },
  {
    id: 'agent-in-rohan',
    name: 'Rohan Malhotra',
    role: 'Commercial & Office Specialist',
    branch: 'Hyderabad & NCR Commercial Desk',
    market: 'INDIA',
    specialization: 'Commercial Leases & Plotted Hubs',
    totalViewingsManaged: 29,
    averageConversionTime: '5.1 days',
    medianFirstTouch: '13 min',
    shortlistApprovalRate: '81%',
    weeklyViewings: [
      { label: 'W1', viewings: 3, handovers: 6 },
      { label: 'W2', viewings: 4, handovers: 7 },
      { label: 'W3', viewings: 5, handovers: 8 },
      { label: 'W4', viewings: 5, handovers: 9 },
      { label: 'W5', viewings: 6, handovers: 10 },
      { label: 'W6', viewings: 6, handovers: 11 },
    ],
    stageTimingHours: [
      { label: 'Intake', hours: 0.3 },
      { label: 'First Call', hours: 2.1 },
      { label: 'Qualify', hours: 14 },
      { label: 'Shortlist', hours: 28 },
      { label: 'Viewing', hours: 78 },
    ],
  },
];

const UAE_AGENTS: SampleAgentProfile[] = [
  {
    id: 'agent-uae-tariq',
    name: 'Tariq Al Mansoori',
    role: 'Principal Luxury Advisor',
    branch: 'Dubai Marina & Waterfront Desk',
    market: 'UAE',
    specialization: 'Waterfront Apartments & Freehold Villas',
    totalViewingsManaged: 39,
    averageConversionTime: '3.6 days',
    medianFirstTouch: '8 min',
    shortlistApprovalRate: '90%',
    weeklyViewings: [
      { label: 'W1', viewings: 4, handovers: 8 },
      { label: 'W2', viewings: 6, handovers: 10 },
      { label: 'W3', viewings: 6, handovers: 11 },
      { label: 'W4', viewings: 7, handovers: 12 },
      { label: 'W5', viewings: 8, handovers: 14 },
      { label: 'W6', viewings: 8, handovers: 15 },
    ],
    stageTimingHours: [
      { label: 'Intake', hours: 0.1 },
      { label: 'First Call', hours: 1.2 },
      { label: 'Qualify', hours: 7.5 },
      { label: 'Shortlist', hours: 16 },
      { label: 'Viewing', hours: 61 },
    ],
  },
  {
    id: 'agent-uae-claire',
    name: 'Claire Bennett',
    role: 'Overseas Investor Consultant',
    branch: 'Downtown & Business Bay Team',
    market: 'UAE',
    specialization: 'Off-Plan Yield & International Investors',
    totalViewingsManaged: 33,
    averageConversionTime: '4.1 days',
    medianFirstTouch: '10 min',
    shortlistApprovalRate: '87%',
    weeklyViewings: [
      { label: 'W1', viewings: 4, handovers: 7 },
      { label: 'W2', viewings: 5, handovers: 9 },
      { label: 'W3', viewings: 5, handovers: 10 },
      { label: 'W4', viewings: 6, handovers: 11 },
      { label: 'W5', viewings: 6, handovers: 12 },
      { label: 'W6', viewings: 7, handovers: 13 },
    ],
    stageTimingHours: [
      { label: 'Intake', hours: 0.2 },
      { label: 'First Call', hours: 1.5 },
      { label: 'Qualify', hours: 9.5 },
      { label: 'Shortlist', hours: 21 },
      { label: 'Viewing', hours: 66 },
    ],
  },
  {
    id: 'agent-uae-faisal',
    name: 'Faisal Al Harbi',
    role: 'Senior Townhouse Broker',
    branch: 'Abu Dhabi & Northern Emirates Desk',
    market: 'UAE',
    specialization: 'Gated Villas & Commercial Zones',
    totalViewingsManaged: 27,
    averageConversionTime: '4.8 days',
    medianFirstTouch: '12 min',
    shortlistApprovalRate: '83%',
    weeklyViewings: [
      { label: 'W1', viewings: 3, handovers: 6 },
      { label: 'W2', viewings: 4, handovers: 7 },
      { label: 'W3', viewings: 4, handovers: 8 },
      { label: 'W4', viewings: 5, handovers: 9 },
      { label: 'W5', viewings: 5, handovers: 9 },
      { label: 'W6', viewings: 6, handovers: 10 },
    ],
    stageTimingHours: [
      { label: 'Intake', hours: 0.2 },
      { label: 'First Call', hours: 1.9 },
      { label: 'Qualify', hours: 13 },
      { label: 'Shortlist', hours: 26 },
      { label: 'Viewing', hours: 74 },
    ],
  },
];

const INDIA_SAMPLE_HISTORY: SampleLeadHistoryRow[] = [
  {
    leadId: 'AKY-IN-4012',
    capturedDate: '2026-11-24',
    sourceChannel: 'Google Search',
    propertyCategory: '3BHK Residential Apartment',
    budgetBand: 'INR 1.4Cr - 1.8Cr',
    branchDesk: 'Bengaluru South & Whitefield',
    advisor: 'Arjun Deshmukh',
    stage: 'Viewing Scheduled',
    callbackSla: '8 min',
    viewingStatus: 'Confirmed Site Tour',
  },
  {
    leadId: 'AKY-IN-4013',
    capturedDate: '2026-11-25',
    sourceChannel: 'Meta Lead Ads',
    propertyCategory: 'RERA New Development',
    budgetBand: 'INR 1.8Cr - 2.6Cr',
    branchDesk: 'Mumbai MMR & Thane Launch Desk',
    advisor: 'Meera Kulkarni',
    stage: 'Qualified Lead',
    callbackSla: '11 min',
    viewingStatus: 'Shortlist Sent for Approval',
  },
  {
    leadId: 'AKY-IN-4014',
    capturedDate: '2026-11-25',
    sourceChannel: 'WhatsApp Desk',
    propertyCategory: 'Grade-A Commercial Office',
    budgetBand: 'INR 95L - 2.2Cr',
    branchDesk: 'Hyderabad & NCR Commercial',
    advisor: 'Rohan Malhotra',
    stage: 'Viewing Scheduled',
    callbackSla: '13 min',
    viewingStatus: 'Confirmed Inspection',
  },
  {
    leadId: 'AKY-IN-4015',
    capturedDate: '2026-11-26',
    sourceChannel: 'Portal Feeds',
    propertyCategory: 'Resale Villa & Plot',
    budgetBand: 'INR 2.5Cr - 4.0Cr',
    branchDesk: 'Bengaluru South & Whitefield',
    advisor: 'Arjun Deshmukh',
    stage: 'Qualified Lead',
    callbackSla: '10 min',
    viewingStatus: 'Pending Buyer Slot',
  },
  {
    leadId: 'AKY-IN-4016',
    capturedDate: '2026-11-27',
    sourceChannel: 'Meta Lead Ads',
    propertyCategory: '2BHK Ready Apartment',
    budgetBand: 'INR 75L - 1.1Cr',
    branchDesk: 'Mumbai MMR & Thane Launch Desk',
    advisor: 'Meera Kulkarni',
    stage: 'New Enquiry',
    callbackSla: '14 min',
    viewingStatus: 'First Touch Completed',
  },
];

const UAE_SAMPLE_HISTORY: SampleLeadHistoryRow[] = [
  {
    leadId: 'AKY-AE-7021',
    capturedDate: '2026-11-24',
    sourceChannel: 'Google Search',
    propertyCategory: '2BR Waterfront Apartment',
    budgetBand: 'AED 2.4M - 3.2M',
    branchDesk: 'Dubai Marina & Waterfront Desk',
    advisor: 'Tariq Al Mansoori',
    stage: 'Viewing Scheduled',
    callbackSla: '7 min',
    viewingStatus: 'Private Viewing Confirmed',
  },
  {
    leadId: 'AKY-AE-7022',
    capturedDate: '2026-11-25',
    sourceChannel: 'Meta Lead Ads',
    propertyCategory: 'Off-Plan Yield Residence',
    budgetBand: 'AED 1.6M - 2.4M',
    branchDesk: 'Downtown & Business Bay Team',
    advisor: 'Claire Bennett',
    stage: 'Viewing Scheduled',
    callbackSla: '10 min',
    viewingStatus: 'Virtual Overseas Walkthrough',
  },
  {
    leadId: 'AKY-AE-7023',
    capturedDate: '2026-11-25',
    sourceChannel: 'WhatsApp Desk',
    propertyCategory: 'Freehold Community Villa',
    budgetBand: 'AED 4.5M - 7.0M',
    branchDesk: 'Abu Dhabi & Northern Emirates',
    advisor: 'Faisal Al Harbi',
    stage: 'Qualified Lead',
    callbackSla: '12 min',
    viewingStatus: 'Shortlist Under Agent Review',
  },
  {
    leadId: 'AKY-AE-7024',
    capturedDate: '2026-11-26',
    sourceChannel: 'Portal Feeds',
    propertyCategory: '3BR Townhouse',
    budgetBand: 'AED 2.8M - 3.8M',
    branchDesk: 'Dubai Marina & Waterfront Desk',
    advisor: 'Tariq Al Mansoori',
    stage: 'Qualified Lead',
    callbackSla: '9 min',
    viewingStatus: 'Pending Buyer Slot',
  },
  {
    leadId: 'AKY-AE-7025',
    capturedDate: '2026-11-27',
    sourceChannel: 'Google Search',
    propertyCategory: 'Commercial Tower Floor',
    budgetBand: 'AED 5.0M - 9.5M',
    branchDesk: 'Downtown & Business Bay Team',
    advisor: 'Claire Bennett',
    stage: 'New Enquiry',
    callbackSla: '11 min',
    viewingStatus: 'Callback Assigned',
  },
];

function escapeCsvCell(raw: string): string {
  const normalized = String(raw ?? '').replace(/\r?\n/g, ' ');
  const formulaSafe = /^[=+\-@\t\r]/.test(normalized) ? `'${normalized}` : normalized;
  return `"${formulaSafe.replace(/"/g, '""')}"`;
}

export function RealtyAgencyDashboardPreview() {
  const { isUae, currency, market } = useMarket();
  const [chartView, setChartView] = useState<'trend' | 'channels'>('trend');
  const [csvDownloaded, setCsvDownloaded] = useState(false);
  const [selectedAgent, setSelectedAgent] = useState<SampleAgentProfile | null>(null);

  const weeklyData = isUae ? UAE_WEEKLY_SAMPLE : INDIA_WEEKLY_SAMPLE;
  const channelData = isUae ? UAE_CHANNEL_SAMPLE : INDIA_CHANNEL_SAMPLE;
  const sampleAgents = isUae ? UAE_AGENTS : INDIA_AGENTS;

  const latest = weeklyData[weeklyData.length - 1];
  const conversionPercent = Math.round((latest.viewingRequests / latest.newLeads) * 100);

  const handleDownloadCsv = () => {
    const rows = isUae ? UAE_SAMPLE_HISTORY : INDIA_SAMPLE_HISTORY;
    const headers = [
      'Lead ID (Sample)',
      'Captured Date',
      'Market Region',
      'Source Channel',
      'Property Category',
      'Budget Band',
      'Branch Desk',
      'Assigned Advisor',
      'Pipeline Stage',
      'Callback SLA',
      'Viewing Status',
    ];

    const csvLines = [
      headers.map(escapeCsvCell).join(','),
      ...rows.map((r) =>
        [
          r.leadId,
          r.capturedDate,
          isUae ? 'United Arab Emirates (AED)' : 'India (INR)',
          r.sourceChannel,
          r.propertyCategory,
          r.budgetBand,
          r.branchDesk,
          r.advisor,
          r.stage,
          r.callbackSla,
          r.viewingStatus,
        ]
          .map(escapeCsvCell)
          .join(',')
      ),
    ];

    const csvBlob = new Blob([`\uFEFF${csvLines.join('\r\n')}`], {
      type: 'text/csv;charset=utf-8;',
    });
    const url = URL.createObjectURL(csvBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `akyin-realty-sample-lead-performance-${market.toLowerCase()}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);

    setCsvDownloaded(true);
    window.setTimeout(() => setCsvDownloaded(false), 2400);
  };

  const kpiCards = useMemo(
    () => [
      {
        label: 'New Leads',
        value: String(latest.newLeads),
        note: isUae ? 'Sample Week 06 · Emirate Intake' : 'Sample Week 06 · Metro Intake',
        icon: Users,
      },
      {
        label: 'Viewing Requests',
        value: String(latest.viewingRequests),
        note: `${conversionPercent}% intake-to-viewing ratio`,
        icon: CalendarCheck2,
      },
      {
        label: 'Qualified Profiles',
        value: String(latest.qualifiedLeads),
        note: `${currency} budget & area verified`,
        icon: ShieldCheck,
      },
      {
        label: 'Median First Touch',
        value: isUae ? '11 min' : '14 min',
        note: 'Sample SLA response window',
        icon: Clock3,
      },
    ],
    [latest, conversionPercent, isUae, currency]
  );

  const branchSnapshot = useMemo(
    () =>
      isUae
        ? [
            {
              branch: 'Dubai Marina & Waterfront Desk',
              focus: 'Apartments · AED 1.5M–4.5M',
              newLeads: 64,
              viewingRequests: 22,
              callbackSla: '9 min',
            },
            {
              branch: 'Downtown & Business Bay Team',
              focus: 'Off-Plan & Yield · AED 2M–8M',
              newLeads: 46,
              viewingRequests: 16,
              callbackSla: '11 min',
            },
            {
              branch: 'Abu Dhabi & Northern Emirates',
              focus: 'Villas & Townhouses · AED 2.5M+',
              newLeads: 32,
              viewingRequests: 10,
              callbackSla: '14 min',
            },
          ]
        : [
            {
              branch: 'Bengaluru South & Whitefield',
              focus: 'Apartments · ₹85L–₹2.8Cr',
              newLeads: 78,
              viewingRequests: 25,
              callbackSla: '12 min',
            },
            {
              branch: 'Mumbai MMR & Thane Launch Desk',
              focus: 'New Projects · ₹1.4Cr–₹5Cr',
              newLeads: 62,
              viewingRequests: 19,
              callbackSla: '14 min',
            },
            {
              branch: 'Hyderabad & NCR Commercial',
              focus: 'Offices & Plots · ₹75L–₹3.5Cr',
              newLeads: 44,
              viewingRequests: 12,
              callbackSla: '16 min',
            },
          ],
    [isUae]
  );

  return (
    <section
      id="realty-agency-dashboard"
      aria-label="Agency Dashboard Sample Preview"
      className="py-20 lg:py-24 bg-[#F5F5F7] border-b border-[#E8E8ED]"
    >
      <EditorialReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-2.5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#6E6E73]">
              <BarChart3 className="w-3.5 h-3.5 text-[#1D1D1F]" aria-hidden="true" />
              <span className="font-semibold text-[#1D1D1F]">Agency Dashboard Preview</span>
              <span aria-hidden="true">·</span>
              <span>Sample Data Visualisation (Non-Functional Demo)</span>
              <span aria-hidden="true">·</span>
              <span>{isUae ? 'UAE (AED)' : 'India (INR)'}</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#1D1D1F] text-balance">
              Principal &amp; Branch Manager Visibility Console.
            </h2>
            <p className="text-sm sm:text-base text-[#6E6E73] leading-relaxed">
              An illustrative interface mockup showing how agency principals review sample weekly New Leads, qualified buyer profiles, and confirmed Viewing Requests, inspect individual advisor scorecards, or export lead activity logs.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto">
            <div
              role="group"
              aria-label="Switch sample chart perspective"
              className="inline-flex items-center p-1 rounded-xl bg-[#FFFFFF] border border-[#E8E8ED]"
            >
              <button
                type="button"
                aria-pressed={chartView === 'trend'}
                onClick={() => setChartView('trend')}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  chartView === 'trend'
                    ? 'bg-[#1D1D1F] text-[#FFFFFF]'
                    : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                }`}
              >
                6-Week Trend
              </button>
              <button
                type="button"
                aria-pressed={chartView === 'channels'}
                onClick={() => setChartView('channels')}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  chartView === 'channels'
                    ? 'bg-[#1D1D1F] text-[#FFFFFF]'
                    : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                }`}
              >
                Source Breakdown
              </button>
            </div>

            <button
              type="button"
              onClick={handleDownloadCsv}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#1D1D1F] hover:bg-[#3A3A3F] text-[#FFFFFF] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shadow-xs"
            >
              {csvDownloaded ? (
                <>
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Sample CSV Downloaded</span>
                </>
              ) : (
                <>
                  <ArrowDownToLine className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Download Performance CSV</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Main Liquid-Glass Mockup Shell */}
        <GlassPanel className="rounded-3xl p-6 sm:p-8 bg-[#FFFFFF] border border-[#E8E8ED] space-y-8">
          {/* KPI Summary Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {kpiCards.map((kpi) => {
              const Icon = kpi.icon;
              return (
                <div
                  key={kpi.label}
                  className="rounded-2xl bg-[#F5F5F7] border border-[#E8E8ED] p-5 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2 text-xs font-medium text-[#6E6E73]">
                    <span>{kpi.label}</span>
                    <Icon className="w-3.5 h-3.5 text-[#1D1D1F]" aria-hidden="true" />
                  </div>
                  <p className="font-mono-num text-2xl sm:text-3xl font-bold text-[#1D1D1F]">
                    {kpi.value}
                  </p>
                  <p className="text-[11px] text-[#6E6E73]">{kpi.note}</p>
                </div>
              );
            })}
          </div>

          {/* Chart + Branch Performance Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Recharts Visualization */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-display text-base font-bold text-[#1D1D1F]">
                    {chartView === 'trend'
                      ? 'Sample Weekly New Leads vs. Viewing Requests'
                      : 'Sample Enquiries & Viewings by Approved Source'}
                  </h3>
                  <p className="text-xs text-[#6E6E73]">
                    Illustrative sample dataset · Hover bars or points to inspect sample totals
                  </p>
                </div>
                <div className="flex items-center gap-4 text-[11px] font-medium text-[#6E6E73]">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-xs bg-[#1D1D1F]" aria-hidden="true" />
                    <span className="text-[#1D1D1F]">New Leads</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-xs bg-[#8E8E93]" aria-hidden="true" />
                    <span>Viewing Requests</span>
                  </span>
                </div>
              </div>

              <div className="h-[290px] w-full rounded-2xl bg-[#F5F5F7]/65 border border-[#E8E8ED] p-3 sm:p-4">
                <ResponsiveContainer width="100%" height="100%">
                  {chartView === 'trend' ? (
                    <AreaChart
                      data={weeklyData}
                      margin={{ top: 10, right: 12, left: -16, bottom: 0 }}
                    >
                      <defs>
                        <linearGradient id="akyinRealtyLeadsFill" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#1D1D1F" stopOpacity={0.18} />
                          <stop offset="95%" stopColor="#1D1D1F" stopOpacity={0.01} />
                        </linearGradient>
                        <linearGradient id="akyinRealtyViewingsFill" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#6E6E73" stopOpacity={0.22} />
                          <stop offset="95%" stopColor="#6E6E73" stopOpacity={0.02} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid stroke="#E8E8ED" strokeDasharray="3 3" vertical={false} />
                      <XAxis
                        dataKey="week"
                        tick={{ fontSize: 11, fill: '#6E6E73' }}
                        axisLine={{ stroke: '#E8E8ED' }}
                        tickLine={false}
                      />
                      <YAxis
                        tick={{ fontSize: 11, fill: '#6E6E73' }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#FFFFFF',
                          borderColor: '#E8E8ED',
                          borderRadius: '12px',
                          fontSize: '12px',
                          color: '#1D1D1F',
                          boxShadow: '0 8px 24px rgba(0,0,0,0.06)',
                        }}
                      />
                      <Area
                        type="monotone"
                        dataKey="newLeads"
                        name="New Leads"
                        stroke="#1D1D1F"
                        strokeWidth={2.2}
                        fill="url(#akyinRealtyLeadsFill)"
                      />
                      <Area
                        type="monotone"
                        dataKey="viewingRequests"
                        name="Viewing Requests"
                        stroke="#6E6E73"
                        strokeWidth={2}
                        fill="url(#akyinRealtyViewingsFill)"
                      />
                    </AreaChart>
                  ) : (
                    <BarChart
                      data={channelData}
                      margin={{ top: 10, right: 12, left: -16, bottom: 0 }}
                    >
                      <CartesianGrid stroke="#E8E8ED" strokeDasharray="3 3" vertical={false} />
                      <XAxis
                        dataKey="channel"
                        tick={{ fontSize: 11, fill: '#6E6E73' }}
                        axisLine={{ stroke: '#E8E8ED' }}
                        tickLine={false}
                      />
                      <YAxis
                        tick={{ fontSize: 11, fill: '#6E6E73' }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#FFFFFF',
                          borderColor: '#E8E8ED',
                          borderRadius: '12px',
                          fontSize: '12px',
                          color: '#1D1D1F',
                          boxShadow: '0 8px 24px rgba(0,0,0,0.06)',
                        }}
                      />
                      <Bar
                        dataKey="newLeads"
                        name="New Leads"
                        fill="#1D1D1F"
                        radius={[6, 6, 0, 0]}
                        barSize={24}
                      />
                      <Bar
                        dataKey="viewingRequests"
                        name="Viewing Requests"
                        fill="#8E8E93"
                        radius={[6, 6, 0, 0]}
                        barSize={24}
                      />
                    </BarChart>
                  )}
                </ResponsiveContainer>
              </div>
            </div>

            {/* Sample Branch Visibility Table */}
            <div className="lg:col-span-5 space-y-4">
              <div>
                <h3 className="font-display text-base font-bold text-[#1D1D1F]">
                  Sample Branch Pipeline View
                </h3>
                <p className="text-xs text-[#6E6E73]">
                  Illustrative owner assignment &amp; callback SLA tracking ({isUae ? 'AED' : 'INR'})
                </p>
              </div>

              <div className="rounded-2xl border border-[#E8E8ED] overflow-hidden bg-[#FFFFFF]">
                <div className="divide-y divide-[#E8E8ED]">
                  {branchSnapshot.map((row) => (
                    <div
                      key={row.branch}
                      className="p-4 hover:bg-[#F5F5F7]/70 transition-colors flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0 space-y-0.5">
                        <p className="text-xs font-bold text-[#1D1D1F] truncate">{row.branch}</p>
                        <p className="text-[11px] text-[#6E6E73] truncate">{row.focus}</p>
                      </div>
                      <div className="flex items-center gap-4 shrink-0 text-right">
                        <div>
                          <p className="font-mono-num text-xs font-bold text-[#1D1D1F]">
                            {row.newLeads}
                          </p>
                          <p className="text-[10px] text-[#6E6E73]">Leads</p>
                        </div>
                        <div>
                          <p className="font-mono-num text-xs font-bold text-[#1D1D1F]">
                            {row.viewingRequests}
                          </p>
                          <p className="text-[10px] text-[#6E6E73]">Viewings</p>
                        </div>
                        <div>
                          <p className="font-mono-num text-xs font-semibold text-[#1D1D1F]">
                            {row.callbackSla}
                          </p>
                          <p className="text-[10px] text-[#6E6E73]">SLA</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <p className="text-[11px] text-[#6E6E73] leading-relaxed">
                Non-functional preview: live client dashboards activate only after CRM/WhatsApp provider integration and verified property stock onboarding.
              </p>
            </div>
          </div>

          {/* Interactive Sample Agent Profiles Strip -> Opens Top Performing Agent D3 Modal */}
          <div className="pt-6 border-t border-[#E8E8ED] space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="font-display text-base font-bold text-[#1D1D1F]">
                  Sample Property Advisors (Click Profile for D3 Performance Modal)
                </h3>
                <p className="text-xs text-[#6E6E73]">
                  Select any sample advisor card below to inspect Total Viewings Managed and Average Conversion Time
                </p>
              </div>
              <span className="font-mono-num text-[11px] font-medium text-[#6E6E73]">
                {sampleAgents.length} Sample Profiles · {isUae ? 'UAE Desk' : 'India Desk'}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {sampleAgents.map((agent) => (
                <button
                  key={agent.id}
                  type="button"
                  onClick={() => setSelectedAgent(agent)}
                  className="text-left rounded-2xl bg-[#F5F5F7]/75 hover:bg-[#F5F5F7] border border-[#E8E8ED] hover:border-[#1D1D1F]/35 p-4 transition-all cursor-pointer group flex flex-col justify-between space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-9 h-9 rounded-full bg-[#1D1D1F] text-[#FFFFFF] font-display text-xs font-bold flex items-center justify-center shrink-0">
                        {agent.name
                          .split(' ')
                          .map((p) => p[0])
                          .slice(0, 2)
                          .join('')}
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-[#1D1D1F] truncate">{agent.name}</p>
                        <p className="text-[11px] text-[#6E6E73] truncate">{agent.role}</p>
                      </div>
                    </div>
                    <ChevronRight
                      className="w-4 h-4 text-[#6E6E73] group-hover:text-[#1D1D1F] group-hover:translate-x-0.5 transition-all shrink-0 mt-1"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#E8E8ED]">
                    <div>
                      <p className="text-[10px] text-[#6E6E73]">Viewings Managed</p>
                      <p className="font-mono-num text-sm font-bold text-[#1D1D1F]">
                        {agent.totalViewingsManaged}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] text-[#6E6E73]">Avg Conversion</p>
                      <p className="font-mono-num text-sm font-bold text-[#1D1D1F]">
                        {agent.averageConversionTime}
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </GlassPanel>
      </EditorialReveal>

      <RealtyAgentModal agent={selectedAgent} onClose={() => setSelectedAgent(null)} />
    </section>
  );
}
