import { useState } from 'react';
import { ArrowRight, Calculator, CheckCircle2, DollarSign, Percent, ShieldCheck, Sparkles } from 'lucide-react';
import { useMarket } from '../context/MarketContext';
import { EditorialReveal } from './EditorialReveal';
import { GlassButton, GlassPanel } from './liquid-glass';

export function RealtyRoiCalculator() {
  const { isUae, currency, formatMarketAmount } = useMarket();

  // Inputs
  const [propertyPrice, setPropertyPrice] = useState<number>(isUae ? 2500000 : 15000000); // AED 2.5M or ₹1.5Cr
  const [annualRentalIncome, setAnnualRentalIncome] = useState<number>(isUae ? 175000 : 1050000); // ~7% yield
  const [annualMaintenance, setAnnualMaintenance] = useState<number>(isUae ? 25000 : 150000); // maintenance/service charges

  // Calculations
  const netAnnualIncome = Math.max(0, annualRentalIncome - annualMaintenance);
  const grossYield = propertyPrice > 0 ? (annualRentalIncome / propertyPrice) * 100 : 0;
  const netYield = propertyPrice > 0 ? (netAnnualIncome / propertyPrice) * 100 : 0;
  const paybackYears = netAnnualIncome > 0 ? propertyPrice / netAnnualIncome : 0;

  return (
    <section
      id="realty-roi-calculator"
      className="py-20 lg:py-24 bg-[#FFFFFF] border-b border-[#E8E8ED]"
      aria-label="Property Investment ROI Calculator"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <EditorialReveal className="max-w-3xl space-y-3">
          <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
            <Calculator className="w-3.5 h-3.5 text-[#1D1D1F]" aria-hidden="true" />
            <span>Investment Analytics · Dual-Market ROI Engine</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#1D1D1F]">
            Property Investment ROI Calculator ({currency}).
          </h2>
          <p className="text-base text-[#6E6E73] leading-relaxed">
            Evaluate gross and net rental yields instantly for Indian residential/commercial units or UAE freehold properties. Adjust acquisition values and operating expenses to project multi-year returns.
          </p>
        </EditorialReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Input Parameters */}
          <GlassPanel className="lg:col-span-6 p-7 sm:p-9 bg-[#F5F5F7] border border-[#E8E8ED] rounded-3xl space-y-6 flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                  Acquisition Parameters
                </span>
                <span className="font-mono-num text-xs font-bold text-[#1D1D1F]">
                  {isUae ? '🇦🇪 UAE · AED Currency' : '🇮🇳 India · INR Currency'}
                </span>
              </div>

              {/* Property Price Input */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label htmlFor="roi-price" className="text-xs font-bold text-[#1D1D1F]">
                    Property Acquisition Price ({currency})
                  </label>
                  <span className="font-mono-num text-sm font-bold text-[#1D1D1F]">
                    {formatMarketAmount(propertyPrice)}
                  </span>
                </div>
                <input
                  id="roi-price"
                  type="range"
                  min={isUae ? 500000 : 2500000}
                  max={isUae ? 20000000 : 100000000}
                  step={isUae ? 50000 : 500000}
                  value={propertyPrice}
                  onChange={(e) => setPropertyPrice(Number(e.target.value))}
                  className="w-full accent-[#1D1D1F] cursor-pointer"
                />
                <div className="flex justify-between text-[10px] font-mono-num text-[#6E6E73]">
                  <span>{formatMarketAmount(isUae ? 500000 : 2500000)}</span>
                  <span>{formatMarketAmount(isUae ? 20000000 : 100000000)}</span>
                </div>
              </div>

              {/* Annual Rental Income Input */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label htmlFor="roi-rental" className="text-xs font-bold text-[#1D1D1F]">
                    Expected Annual Rental Income ({currency})
                  </label>
                  <span className="font-mono-num text-sm font-bold text-[#1D1D1F]">
                    {formatMarketAmount(annualRentalIncome)}
                  </span>
                </div>
                <input
                  id="roi-rental"
                  type="range"
                  min={isUae ? 30000 : 150000}
                  max={isUae ? 1500000 : 8000000}
                  step={isUae ? 10000 : 50000}
                  value={annualRentalIncome}
                  onChange={(e) => setAnnualRentalIncome(Number(e.target.value))}
                  className="w-full accent-[#1D1D1F] cursor-pointer"
                />
                <div className="flex justify-between text-[10px] font-mono-num text-[#6E6E73]">
                  <span>{formatMarketAmount(isUae ? 30000 : 150000)}</span>
                  <span>{formatMarketAmount(isUae ? 1500000 : 8000000)}</span>
                </div>
              </div>

              {/* Annual Maintenance Expenses */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label htmlFor="roi-maint" className="text-xs font-bold text-[#1D1D1F]">
                    Annual Maintenance &amp; Service Charges ({currency})
                  </label>
                  <span className="font-mono-num text-sm font-bold text-[#1D1D1F]">
                    {formatMarketAmount(annualMaintenance)}
                  </span>
                </div>
                <input
                  id="roi-maint"
                  type="range"
                  min={isUae ? 5000 : 20000}
                  max={isUae ? 200000 : 1000000}
                  step={isUae ? 5000 : 10000}
                  value={annualMaintenance}
                  onChange={(e) => setAnnualMaintenance(Number(e.target.value))}
                  className="w-full accent-[#1D1D1F] cursor-pointer"
                />
                <div className="flex justify-between text-[10px] font-mono-num text-[#6E6E73]">
                  <span>{formatMarketAmount(isUae ? 5000 : 20000)}</span>
                  <span>{formatMarketAmount(isUae ? 200000 : 1000000)}</span>
                </div>
              </div>
            </div>

            <p className="text-xs text-[#6E6E73] pt-4 border-t border-[#E8E8ED]">
              Calculation assumes baseline rental occupancy. Excludes local registration stamp duty, agency brokerage fees, and mortgage financing leverage.
            </p>
          </GlassPanel>

          {/* Right Column: Interactive Summary & Yield Cards */}
          <GlassPanel className="lg:col-span-6 p-7 sm:p-9 bg-white border border-[#E8E8ED] rounded-3xl space-y-6 flex flex-col justify-between shadow-sm">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                  Projected Return on Investment
                </span>
                <span className="px-3 py-1 rounded-full bg-[#1D1D1F] text-white text-xs font-bold font-mono-num">
                  {currency} Summary
                </span>
              </div>

              {/* Yield Metrics Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-5 rounded-2xl bg-[#F5F5F7] border border-[#E8E8ED] space-y-1">
                  <p className="text-xs font-medium text-[#6E6E73]">Gross Rental Yield</p>
                  <p className="font-mono-num text-3xl font-bold text-[#1D1D1F]">
                    {grossYield.toFixed(2)}%
                  </p>
                  <p className="text-[11px] text-[#6E6E73]">Before expenses</p>
                </div>

                <div className="p-5 rounded-2xl bg-[#1D1D1F] text-white space-y-1 shadow-md">
                  <p className="text-xs font-medium text-white/80">Net Operating Yield</p>
                  <p className="font-mono-num text-3xl font-bold text-white">
                    {netYield.toFixed(2)}%
                  </p>
                  <p className="text-[11px] text-white/70">After maintenance</p>
                </div>
              </div>

              {/* Additional Financial Breakdown */}
              <div className="space-y-3 rounded-2xl bg-[#F5F5F7] border border-[#E8E8ED] p-5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#6E6E73]">Net Annual Rental Income:</span>
                  <span className="font-mono-num font-bold text-[#1D1D1F]">
                    {formatMarketAmount(netAnnualIncome)} / yr
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#6E6E73]">Estimated Payback Horizon:</span>
                  <span className="font-mono-num font-bold text-[#1D1D1F]">
                    {paybackYears > 0 ? `${paybackYears.toFixed(1)} Years` : 'N/A'}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#6E6E73]">Regional Market Benchmark:</span>
                  <span className="font-mono-num font-semibold text-emerald-600">
                    {isUae ? '6.2% – 8.5% (Dubai Prime)' : '4.5% – 6.8% (Metro Core)'}
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#E8E8ED] flex items-center justify-between gap-3">
              <span className="text-xs text-[#6E6E73]">
                Pair with AKYIN Realty acquisition campaigns.
              </span>
              <GlassButton
                variant="primary"
                size="sm"
                onClick={() => {
                  document.getElementById('realty-property-enquiry')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <span>Enquire on Property Mandate</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </GlassButton>
            </div>
          </GlassPanel>
        </div>
      </div>
    </section>
  );
}
