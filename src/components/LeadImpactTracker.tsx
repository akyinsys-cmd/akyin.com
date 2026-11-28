import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  BarChart2,
  CheckCircle2,
  DollarSign,
  Download,
  RefreshCw,
  ShieldCheck,
  TrendingUp,
  Users,
} from 'lucide-react';
import { AnimatePresence, animate, motion, useReducedMotion } from 'motion/react';
import {
  Area,
  AreaChart,
  Brush,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

interface AnimatedMetricNumberProps {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  reducedMotion: boolean;
}

function AnimatedMetricNumber({
  value,
  decimals = 0,
  prefix = '',
  suffix = '',
  reducedMotion,
}: AnimatedMetricNumberProps) {
  const [displayValue, setDisplayValue] = useState<number>(reducedMotion ? value : 0);
  const currentRef = useRef<number>(reducedMotion ? value : 0);

  useEffect(() => {
    if (reducedMotion) {
      currentRef.current = value;
      setDisplayValue(value);
      return;
    }

    const from = currentRef.current;
    const controls = animate(from, value, {
      duration: 0.45,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        currentRef.current = latest;
        setDisplayValue(latest);
      },
    });

    return () => controls.stop();
  }, [value, reducedMotion]);

  const formatted =
    decimals > 0
      ? displayValue.toFixed(decimals)
      : Math.round(displayValue).toLocaleString('en-IN');

  return (
    <span className="tabular-nums">
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

export function LeadImpactTracker() {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const [adBudget, setAdBudget] = useState<number>(100000); // INR monthly ad budget
  const [vehicleTier, setVehicleTier] = useState<'mass' | 'suv' | 'luxury'>('suv');
  const [zoomRange, setZoomRange] = useState<'7d' | '14d' | '30d'>('30d');
  const [chartDataMode, setChartDataMode] = useState<'current' | 'benchmark'>('current');
  const [reloadNonce, setReloadNonce] = useState<number>(0);

  // Tier multipliers (Current AKYIN Performance vs. Industry-Average Automotive Benchmark)
  const tierConfig = {
    mass: {
      name: 'Hatchback / Compact Sedan',
      cpl: 280,
      testDriveRate: 0.38,
      conversionRate: 0.16,
      industryCpl: 365,
      industryTestDriveRate: 0.29,
      industryConversionRate: 0.11,
    },
    suv: {
      name: 'Midsize SUV / Compact SUV',
      cpl: 450,
      testDriveRate: 0.42,
      conversionRate: 0.19,
      industryCpl: 590,
      industryTestDriveRate: 0.31,
      industryConversionRate: 0.13,
    },
    luxury: {
      name: 'Luxury / EV Premium',
      cpl: 1200,
      testDriveRate: 0.28,
      conversionRate: 0.12,
      industryCpl: 1550,
      industryTestDriveRate: 0.21,
      industryConversionRate: 0.08,
    },
  };

  const currentTier = tierConfig[vehicleTier];
  const estimatedLeads = Math.round(adBudget / currentTier.cpl);
  const estimatedTestDrives = Math.round(estimatedLeads * currentTier.testDriveRate);
  const costPerTestDrive = Math.round(adBudget / Math.max(1, estimatedTestDrives));
  const estimatedBookings = Math.round(estimatedTestDrives * currentTier.conversionRate);
  const showroomConversionRateNum = Number((currentTier.conversionRate * 100).toFixed(1));

  const industryEstimatedLeads = Math.round(adBudget / currentTier.industryCpl);
  const industryEstimatedTestDrives = Math.round(
    industryEstimatedLeads * currentTier.industryTestDriveRate
  );
  const industryAvgCptd = Math.round(adBudget / Math.max(1, industryEstimatedTestDrives));

  // Generate 30-day Cost Per Test Drive trend data (Current Performance + Industry Benchmark)
  const fullTrendData = useMemo(() => {
    const data = [];
    const baseCptd = costPerTestDrive;
    const now = new Date();
    const reloadWave = (reloadNonce % 3) * 0.015;
    for (let i = 29; i >= 0; i--) {
      const d = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
      const dateStr = d.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' });
      const variance = 1 + Math.sin(i * 0.5 + reloadWave * 10) * 0.08 + (i / 30) * 0.05;
      const industryVariance = 1 + Math.sin(i * 0.45 + 0.8 + reloadWave * 6) * 0.055 + (i / 30) * 0.03;
      const cptd = Math.round(baseCptd * variance);
      const industryCptd = Math.round(industryAvgCptd * industryVariance);
      data.push({
        day: dateStr,
        cptd: Math.max(500, cptd),
        industryCptd: Math.max(650, industryCptd),
        leads: Math.round((estimatedLeads / 30) * (1 + Math.cos(i * 0.4) * 0.1)),
      });
    }
    return data;
  }, [costPerTestDrive, industryAvgCptd, estimatedLeads, reloadNonce]);

  // Filter trend data according to zoom range
  const trendData = useMemo(() => {
    if (zoomRange === '7d') return fullTrendData.slice(-7);
    if (zoomRange === '14d') return fullTrendData.slice(-14);
    return fullTrendData;
  }, [fullTrendData, zoomRange]);

  // Calculate 30-day moving average for Cost Per Test Drive & Industry Benchmark average
  const movingAverageCptd = useMemo(() => {
    if (fullTrendData.length === 0) return 0;
    const sum = fullTrendData.reduce((acc, curr) => acc + curr.cptd, 0);
    return Math.round(sum / fullTrendData.length);
  }, [fullTrendData]);

  const industryMovingAvgCptd = useMemo(() => {
    if (fullTrendData.length === 0) return 0;
    const sum = fullTrendData.reduce((acc, curr) => acc + curr.industryCptd, 0);
    return Math.round(sum / fullTrendData.length);
  }, [fullTrendData]);

  const cptdEfficiencyGainPct = useMemo(() => {
    if (industryMovingAvgCptd <= 0) return 0;
    return Math.max(
      0,
      Math.round(((industryMovingAvgCptd - movingAverageCptd) / industryMovingAvgCptd) * 100)
    );
  }, [movingAverageCptd, industryMovingAvgCptd]);

  const isAboveMovingAverage = costPerTestDrive > movingAverageCptd;
  const [pulseKey, setPulseKey] = useState<number>(0);
  const isFirstRenderRef = useRef<boolean>(true);

  useEffect(() => {
    if (isFirstRenderRef.current) {
      isFirstRenderRef.current = false;
      return;
    }
    setPulseKey((k) => k + 1);
  }, [vehicleTier, reloadNonce]);

  // Handle CSV download
  const handleDownloadCsv = () => {
    const headers =
      'Day,Cost Per Test Drive (INR),Industry Benchmark CPTD (INR),Estimated Leads,Ad Budget (INR),Vehicle Tier\n';
    const rows = fullTrendData
      .map(
        (item) =>
          `${item.day},${item.cptd},${item.industryCptd},${item.leads},${adBudget},"${currentTier.name}"`
      )
      .join('\n');
    const csvContent = 'data:text/csv;charset=utf-8,' + encodeURIComponent(headers + rows);
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `akyin_dealership_lead_impact_${vehicleTier}_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
      className="rounded-3xl border border-[#E8E8ED] bg-white/90 backdrop-blur-2xl p-5 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.06)] space-y-6 sm:space-y-8"
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 border-b border-[#E8E8ED] pb-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 text-[#6E6E73] text-xs font-semibold">
            <Activity
              className={`w-3.5 h-3.5 ${shouldReduceMotion ? '' : 'animate-pulse'}`}
              aria-hidden="true"
            />
            <span>Real-Time Dealership Lead Impact Tracker</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1D1D1F] text-balance">
            Live Dealership KPI Simulator &amp; ROI Forecast
          </h3>
          <p className="text-sm text-[#6E6E73] max-w-2xl">
            Simulate your monthly advertising spend and vehicle category to instantly calculate projected cost per test drive, lead qualification yield, and showroom conversion rate.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2.5 sm:gap-3 w-full lg:w-auto">
          <div
            role="group"
            aria-label="Select vehicle segment tier"
            className="grid grid-cols-3 sm:flex items-center gap-1.5 bg-[#F5F5F7] p-1.5 rounded-2xl border border-[#E8E8ED] w-full sm:w-auto"
          >
            {(['mass', 'suv', 'luxury'] as const).map((tier) => (
              <button
                key={tier}
                type="button"
                aria-pressed={vehicleTier === tier}
                onClick={() => setVehicleTier(tier)}
                className={`px-2.5 sm:px-3 py-2 text-xs font-semibold rounded-xl transition-all cursor-pointer whitespace-nowrap truncate ${
                  vehicleTier === tier
                    ? 'bg-white text-[#1D1D1F] shadow-xs border border-[#E8E8ED]'
                    : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                }`}
              >
                {tier === 'mass' ? 'Hatch / Sedan' : tier === 'suv' ? 'SUV Range' : 'Luxury / EV'}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2.5 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => setReloadNonce((n) => n + 1)}
              aria-label="Refresh performance forecast"
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-2xl bg-[#F5F5F7] hover:bg-[#E8E8ED]/70 text-[#1D1D1F] text-xs font-semibold border border-[#E8E8ED] transition-all cursor-pointer active:scale-[0.98] whitespace-nowrap shrink-0"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 transition-transform duration-300 ${
                  reloadNonce > 0 && !shouldReduceMotion ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
              <span>Refresh</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadCsv}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl bg-[#1D1D1F] hover:bg-[#3A3A3F] text-white text-xs font-semibold shadow-sm transition-all cursor-pointer active:scale-[0.98] whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Export CSV Report</span>
            </button>
          </div>
        </div>
      </div>

      {/* Moving Average Alert Notification Badge */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.4, delay: 0.08, ease: EASE_OUT_EXPO }}
        className={`rounded-2xl p-4 border flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 transition-colors duration-300 ${
          isAboveMovingAverage
            ? 'bg-amber-50/90 border-amber-300 text-amber-900 shadow-xs'
            : 'bg-emerald-50/80 border-emerald-300 text-emerald-900 shadow-xs'
        }`}
      >
        <div className="flex items-start sm:items-center gap-3">
          <motion.div
            key={isAboveMovingAverage ? 'alert-icon' : 'ok-icon'}
            initial={shouldReduceMotion ? false : { scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
            className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
              isAboveMovingAverage ? 'bg-amber-200 text-amber-800' : 'bg-emerald-200 text-emerald-800'
            }`}
          >
            {isAboveMovingAverage ? <AlertTriangle className="w-5 h-5" /> : <ShieldCheck className="w-5 h-5" />}
          </motion.div>
          <div className="space-y-0.5">
            <AnimatePresence mode="wait">
              <motion.p
                key={isAboveMovingAverage ? 'above' : 'below'}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -4 }}
                transition={{ duration: 0.2 }}
                className="text-xs font-bold"
              >
                {isAboveMovingAverage
                  ? 'CPTD Alert: Current Cost Per Test Drive exceeds 30-day moving average.'
                  : 'CPTD Efficiency: Current Cost Per Test Drive is running below 30-day benchmark.'}
              </motion.p>
            </AnimatePresence>
            <p className="text-[11px] opacity-80">
              Current CPTD:{' '}
              <span className="font-mono font-bold">
                <AnimatedMetricNumber
                  value={costPerTestDrive}
                  prefix="₹"
                  reducedMotion={shouldReduceMotion}
                />
              </span>{' '}
              vs 30-Day Avg:{' '}
              <span className="font-mono font-bold">
                <AnimatedMetricNumber
                  value={movingAverageCptd}
                  prefix="₹"
                  reducedMotion={shouldReduceMotion}
                />
              </span>
            </p>
          </div>
        </div>
        <div className="text-[11px] font-mono text-current/80 sm:px-3 sm:py-1 sm:rounded-full sm:bg-white/70 sm:border sm:border-black/10 self-start sm:self-auto shrink-0">
          30-Day Benchmark
        </div>
      </motion.div>

      {/* Interactive Sliders & KPIs — Stacked vertically on mobile, 3-col grid on desktop */}
      <div className="flex flex-col lg:grid lg:grid-cols-3 gap-6">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45, delay: 0.1, ease: EASE_OUT_EXPO }}
          className="lg:col-span-1 rounded-2xl border border-[#E8E8ED] bg-[#F5F5F7]/70 p-5 space-y-5"
        >
          <div className="space-y-2">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 text-xs font-semibold">
              <span className="text-[#1D1D1F]">Monthly Ad Spend Budget</span>
              <span className="font-mono text-[#1D1D1F] text-sm">
                <AnimatedMetricNumber
                  value={adBudget}
                  prefix="₹"
                  reducedMotion={shouldReduceMotion}
                />
              </span>
            </div>
            <input
              type="range"
              min={30000}
              max={500000}
              step={10000}
              value={adBudget}
              aria-label="Monthly ad spend budget"
              onChange={(e) => setAdBudget(Number(e.target.value))}
              className="w-full accent-[#1D1D1F] cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-[#6E6E73] font-mono">
              <span>₹30,000</span>
              <span>₹2.5L</span>
              <span>₹5,00,000</span>
            </div>
          </div>

          <div className="space-y-3 pt-3 border-t border-[#E8E8ED]">
            <AnimatePresence mode="wait">
              <motion.p
                key={vehicleTier}
                initial={shouldReduceMotion ? false : { opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, x: 6 }}
                transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                className="text-xs font-bold uppercase tracking-wider text-[#6E6E73]"
              >
                Selected Model Profile:{' '}
                <span className="text-[#1D1D1F] font-semibold">{currentTier.name}</span>
              </motion.p>
            </AnimatePresence>
            <div className="divide-y divide-[#E8E8ED]/80 text-xs text-[#4A4A4F]">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-0.5 sm:gap-2 py-2 sm:py-1.5">
                <span>Avg Cost Per Lead (CPL)</span>
                <span className="font-mono font-bold text-[#1D1D1F] text-sm sm:text-xs">
                  <AnimatedMetricNumber
                    value={currentTier.cpl}
                    prefix="₹"
                    reducedMotion={shouldReduceMotion}
                  />
                </span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-0.5 sm:gap-2 py-2 sm:py-1.5">
                <span>Test-Drive Booking Rate</span>
                <span className="font-mono font-bold text-[#1D1D1F] text-sm sm:text-xs">
                  <AnimatedMetricNumber
                    value={currentTier.testDriveRate * 100}
                    suffix="%"
                    reducedMotion={shouldReduceMotion}
                  />
                </span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-0.5 sm:gap-2 py-2 sm:py-1.5">
                <span>Showroom Conversion Rate</span>
                <span className="font-mono font-bold text-[#1D1D1F] text-sm sm:text-xs">
                  <AnimatedMetricNumber
                    value={showroomConversionRateNum}
                    decimals={1}
                    suffix="%"
                    reducedMotion={shouldReduceMotion}
                  />
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Key Performance Indicator Cards — Single-column stacked cards on mobile, 2x2 grid from md+ */}
        <motion.div
          animate={
            pulseKey > 0 && !shouldReduceMotion
              ? { scale: [1, 1.008, 1] }
              : undefined
          }
          transition={{ duration: 0.32, ease: EASE_OUT_EXPO }}
          className="lg:col-span-2 flex flex-col md:grid md:grid-cols-2 gap-4"
        >
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14, scale: 0.985 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.4, delay: 0.08, ease: EASE_OUT_EXPO }}
            className="rounded-2xl border border-[#E8E8ED] bg-gradient-to-br from-[#F5F5F7] to-white p-5 space-y-2 shadow-xs"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#6E6E73]">
                Cost Per Test Drive (CPTD)
              </span>
              <div className="w-8 h-8 rounded-full bg-white border border-[#E8E8ED] flex items-center justify-center text-[#1D1D1F] shrink-0">
                <DollarSign className="w-4 h-4" aria-hidden="true" />
              </div>
            </div>
            <p className="text-3xl font-bold font-mono text-[#1D1D1F]">
              <AnimatedMetricNumber
                value={costPerTestDrive}
                prefix="₹"
                reducedMotion={shouldReduceMotion}
              />
            </p>
            <p className="text-[11px] text-[#6E6E73]">
              Optimized ad targeting and instant telephonic qualification reduce wasted spend.
            </p>
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14, scale: 0.985 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.4, delay: 0.14, ease: EASE_OUT_EXPO }}
            className="rounded-2xl border border-emerald-500/20 bg-gradient-to-br from-emerald-50/80 to-white p-5 space-y-2 shadow-xs"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
                Showroom Conversion Rate
              </span>
              <div className="w-8 h-8 rounded-full bg-emerald-100/80 flex items-center justify-center text-emerald-700 shrink-0">
                <TrendingUp className="w-4 h-4" aria-hidden="true" />
              </div>
            </div>
            <p className="text-3xl font-bold font-mono text-[#1D1D1F]">
              <AnimatedMetricNumber
                value={showroomConversionRateNum}
                decimals={1}
                suffix="%"
                reducedMotion={shouldReduceMotion}
              />
            </p>
            <p className="text-[11px] text-[#6E6E73]">
              Projected showroom delivery and booking rate from verified test-drive leads.
            </p>
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14, scale: 0.985 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.4, delay: 0.2, ease: EASE_OUT_EXPO }}
            className="rounded-2xl border border-[#E8E8ED] bg-[#F5F5F7]/70 p-5 space-y-2"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#6E6E73]">
                Projected Test Drives
              </span>
              <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#1D1D1F] shrink-0">
                <Users className="w-4 h-4" aria-hidden="true" />
              </div>
            </div>
            <p className="text-2xl font-bold font-mono text-[#1D1D1F]">
              <AnimatedMetricNumber
                value={estimatedTestDrives}
                reducedMotion={shouldReduceMotion}
              />{' '}
              <span className="text-xs font-normal text-[#6E6E73]">/mo</span>
            </p>
            <p className="text-[11px] text-[#6E6E73]">
              From{' '}
              <AnimatedMetricNumber
                value={estimatedLeads}
                reducedMotion={shouldReduceMotion}
              />{' '}
              inbound digital enquiries captured.
            </p>
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14, scale: 0.985 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.4, delay: 0.26, ease: EASE_OUT_EXPO }}
            className="rounded-2xl border border-[#E8E8ED] bg-[#F5F5F7]/70 p-5 space-y-2"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#6E6E73]">
                Estimated Car Bookings
              </span>
              <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#1D1D1F] shrink-0">
                <CheckCircle2 className="w-4 h-4 text-[#1D1D1F]" aria-hidden="true" />
              </div>
            </div>
            <p className="text-2xl font-bold font-mono text-[#1D1D1F]">
              <AnimatedMetricNumber
                value={estimatedBookings}
                reducedMotion={shouldReduceMotion}
              />{' '}
              <span className="text-xs font-normal text-[#6E6E73]">Vehicles</span>
            </p>
            <p className="text-[11px] text-[#6E6E73]">
              Based on historical dealership conversion benchmarks.
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* Cost Per Test Drive Trend Chart with Current Performance vs Industry Benchmark Toggle & Zoom Range */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.48, delay: 0.22, ease: EASE_OUT_EXPO }}
        className="rounded-2xl border border-[#E8E8ED] bg-[#F5F5F7]/50 p-4 sm:p-6 space-y-4"
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-[#E8E8ED] pb-4">
          <div className="flex items-start sm:items-center gap-2.5">
            <div
              className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                chartDataMode === 'current'
                  ? 'bg-[#F5F5F7] text-[#1D1D1F] border border-[#E8E8ED]'
                  : 'bg-amber-100 text-amber-700'
              }`}
            >
              <BarChart2 className="w-4 h-4" aria-hidden="true" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-[#1D1D1F]">
                {chartDataMode === 'current'
                  ? 'Cost Per Test Drive (CPTD) — Current Performance Trend'
                  : 'Cost Per Test Drive (CPTD) — Industry-Average Automotive Benchmark'}
              </h4>
              <p className="text-[11px] text-[#6E6E73]">
                {chartDataMode === 'current' ? (
                  <>
                    30-Day Current Avg:{' '}
                    <span className="font-mono font-semibold text-[#1D1D1F]">
                      ₹{movingAverageCptd.toLocaleString('en-IN')}
                    </span>{' '}
                    · {cptdEfficiencyGainPct}% lower CPTD than industry avg (₹
                    {industryMovingAvgCptd.toLocaleString('en-IN')})
                  </>
                ) : (
                  <>
                    30-Day Industry Avg:{' '}
                    <span className="font-mono font-semibold text-[#1D1D1F]">
                      ₹{industryMovingAvgCptd.toLocaleString('en-IN')}
                    </span>{' '}
                    · Standard unfiltered dealer funnels vs. AKYIN ₹
                    {movingAverageCptd.toLocaleString('en-IN')}
                  </>
                )}
              </p>
            </div>
          </div>

          {/* Dataset Switcher (Current vs Industry Benchmark) + Zoom Range Toggle */}
          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2">
            <div
              role="group"
              aria-label="Toggle chart dataset between current performance and industry average benchmark"
              className="grid grid-cols-2 sm:inline-flex items-center gap-1 bg-white p-1 rounded-xl border border-[#E8E8ED]"
            >
              <button
                type="button"
                aria-pressed={chartDataMode === 'current'}
                onClick={() => setChartDataMode('current')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  chartDataMode === 'current'
                    ? 'bg-[#1D1D1F] text-white shadow-xs'
                    : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                }`}
              >
                Current Performance
              </button>
              <button
                type="button"
                aria-pressed={chartDataMode === 'benchmark'}
                onClick={() => setChartDataMode('benchmark')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  chartDataMode === 'benchmark'
                    ? 'bg-amber-600 text-white shadow-xs'
                    : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                }`}
              >
                Industry Benchmark
              </button>
            </div>

            <div
              role="group"
              aria-label="Select trend chart date range"
              className="flex items-center justify-between sm:justify-start gap-1 bg-white p-1 rounded-xl border border-[#E8E8ED]"
            >
              <span className="text-[11px] font-semibold text-[#6E6E73] px-2">Zoom:</span>
              <div className="flex items-center gap-1">
                {(['7d', '14d', '30d'] as const).map((range) => (
                  <button
                    key={range}
                    type="button"
                    aria-pressed={zoomRange === range}
                    onClick={() => setZoomRange(range)}
                    className={`px-2.5 py-1 text-xs font-semibold rounded-lg transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                      zoomRange === range
                        ? 'bg-[#1D1D1F] text-white shadow-xs'
                        : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                    }`}
                  >
                    {range.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <motion.div
          key={`${chartDataMode}-${zoomRange}-${vehicleTier}-${reloadNonce}`}
          initial={shouldReduceMotion ? false : { opacity: 0.4 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
          className="h-56 w-full pt-2"
        >
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={trendData} margin={{ top: 10, right: 10, left: -12, bottom: 0 }}>
              <defs>
                <linearGradient id="cptdZoomGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#1D1D1F" stopOpacity={0.22} />
                  <stop offset="95%" stopColor="#1D1D1F" stopOpacity={0.0} />
                </linearGradient>
                <linearGradient id="industryCptdGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#D97706" stopOpacity={0.32} />
                  <stop offset="95%" stopColor="#D97706" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#E8E8ED" vertical={false} />
              <XAxis dataKey="day" stroke="#86868B" fontSize={10} tickLine={false} />
              <YAxis stroke="#86868B" fontSize={10} tickLine={false} tickFormatter={(v) => `₹${v}`} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(255,255,255,0.95)',
                  backdropFilter: 'blur(16px)',
                  borderRadius: '12px',
                  border: '1px solid #E8E8ED',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.08)',
                  fontSize: '12px',
                }}
                formatter={(val: unknown) => [
                  `₹${Number(val || 0).toLocaleString('en-IN')}`,
                  chartDataMode === 'current'
                    ? 'Current Performance CPTD'
                    : 'Industry-Avg Automotive CPTD',
                ]}
                labelStyle={{ fontWeight: 'bold', color: '#1D1D1F' }}
              />
              <Area
                type="monotone"
                dataKey={chartDataMode === 'current' ? 'cptd' : 'industryCptd'}
                stroke={chartDataMode === 'current' ? '#1D1D1F' : '#D97706'}
                strokeWidth={2.5}
                fillOpacity={1}
                fill={
                  chartDataMode === 'current'
                    ? 'url(#cptdZoomGradient)'
                    : 'url(#industryCptdGradient)'
                }
                isAnimationActive={!shouldReduceMotion}
                animationDuration={450}
                animationEasing="ease-out"
              />
              {zoomRange === '30d' && (
                <Brush
                  dataKey="day"
                  height={22}
                  stroke={chartDataMode === 'current' ? '#1D1D1F' : '#D97706'}
                  fill="#F5F5F7"
                />
              )}
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
