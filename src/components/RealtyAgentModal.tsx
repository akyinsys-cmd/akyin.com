import { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import { CalendarCheck2, Clock3, ShieldCheck, UserCheck } from 'lucide-react';
import { GlassModal } from './liquid-glass';

export interface SampleAgentProfile {
  id: string;
  name: string;
  role: string;
  branch: string;
  market: 'INDIA' | 'UAE';
  specialization: string;
  totalViewingsManaged: number;
  averageConversionTime: string;
  medianFirstTouch: string;
  shortlistApprovalRate: string;
  weeklyViewings: Array<{ label: string; viewings: number; handovers: number }>;
  stageTimingHours: Array<{ label: string; hours: number }>;
}

interface RealtyAgentModalProps {
  agent: SampleAgentProfile | null;
  onClose: () => void;
}

export function RealtyAgentModal({ agent, onClose }: RealtyAgentModalProps) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [chartMode, setChartMode] = useState<'viewings' | 'timing'>('viewings');

  useEffect(() => {
    setChartMode('viewings');
  }, [agent?.id]);

  useEffect(() => {
    const svgEl = svgRef.current;
    if (!agent || !svgEl) return;

    const svg = d3.select(svgEl);
    svg.selectAll('*').remove();

    const width = 560;
    const height = 240;
    const margin = { top: 24, right: 16, bottom: 36, left: 38 };
    const innerWidth = width - margin.left - margin.right;
    const innerHeight = height - margin.top - margin.bottom;

    const root = svg
      .attr('viewBox', `0 0 ${width} ${height}`)
      .append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`);

    const dataset =
      chartMode === 'viewings'
        ? agent.weeklyViewings.map((d) => ({
            label: d.label,
            value: d.viewings,
            unit: 'viewings',
          }))
        : agent.stageTimingHours.map((d) => ({
            label: d.label,
            value: d.hours,
            unit: 'hrs',
          }));

    const maxVal = d3.max(dataset, (d) => d.value) || 10;

    const xScale = d3
      .scaleBand()
      .domain(dataset.map((d) => d.label))
      .range([0, innerWidth])
      .padding(0.32);

    const yScale = d3
      .scaleLinear()
      .domain([0, maxVal * 1.2])
      .nice()
      .range([innerHeight, 0]);

    // Subtle horizontal gridlines
    const yTicks = yScale.ticks(4);
    root
      .selectAll('.grid-line')
      .data(yTicks)
      .enter()
      .append('line')
      .attr('x1', 0)
      .attr('x2', innerWidth)
      .attr('y1', (d) => yScale(d))
      .attr('y2', (d) => yScale(d))
      .attr('stroke', '#E8E8ED')
      .attr('stroke-dasharray', '3 3');

    // Y axis labels
    root
      .append('g')
      .call(d3.axisLeft(yScale).ticks(4).tickSize(0).tickPadding(8))
      .call((g) => g.select('.domain').remove())
      .selectAll('text')
      .attr('fill', '#6E6E73')
      .style('font-size', '11px')
      .style('font-family', 'ui-monospace, SFMono-Regular, Menlo, monospace');

    // X axis labels
    root
      .append('g')
      .attr('transform', `translate(0,${innerHeight})`)
      .call(d3.axisBottom(xScale).tickSize(0).tickPadding(10))
      .call((g) => g.select('.domain').attr('stroke', '#E8E8ED'))
      .selectAll('text')
      .attr('fill', '#1D1D1F')
      .style('font-size', '11px')
      .style('font-weight', '600');

    // Animated D3 Bars
    const bars = root
      .selectAll('.agent-bar')
      .data(dataset)
      .enter()
      .append('rect')
      .attr('x', (d) => xScale(d.label) ?? 0)
      .attr('width', xScale.bandwidth())
      .attr('rx', 6)
      .attr('ry', 6)
      .attr('fill', '#1D1D1F')
      .attr('y', innerHeight)
      .attr('height', 0);

    bars
      .transition()
      .duration(480)
      .ease(d3.easeCubicOut)
      .attr('y', (d) => yScale(d.value))
      .attr('height', (d) => Math.max(0, innerHeight - yScale(d.value)));

    // Tabular value labels centered above each bar
    root
      .selectAll('.bar-value-label')
      .data(dataset)
      .enter()
      .append('text')
      .attr('x', (d) => (xScale(d.label) ?? 0) + xScale.bandwidth() / 2)
      .attr('y', (d) => yScale(d.value) - 6)
      .attr('text-anchor', 'middle')
      .attr('fill', '#1D1D1F')
      .style('font-size', '11px')
      .style('font-weight', '700')
      .style('font-family', 'ui-monospace, SFMono-Regular, Menlo, monospace')
      .attr('opacity', 0)
      .text((d) => (chartMode === 'timing' ? `${d.value}h` : String(d.value)))
      .transition()
      .delay(180)
      .duration(260)
      .attr('opacity', 1);
  }, [agent, chartMode]);

  return (
    <GlassModal
      open={Boolean(agent)}
      onClose={onClose}
      title="Top Performing Agent"
      subtitle={
        agent
          ? `${agent.name} · ${agent.branch} · ${
              agent.market === 'UAE' ? 'UAE (AED)' : 'India (INR)'
            }`
          : undefined
      }
      maxWidthClass="max-w-2xl"
    >
      {agent && (
        <div className="space-y-6">
          {/* Advisor Identity Strip */}
          <div className="rounded-2xl bg-[#F5F5F7] border border-[#E8E8ED] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-full bg-[#1D1D1F] text-[#FFFFFF] font-display text-sm font-bold flex items-center justify-center shrink-0">
                {agent.name
                  .split(' ')
                  .map((p) => p[0])
                  .slice(0, 2)
                  .join('')}
              </span>
              <div>
                <p className="text-sm font-bold text-[#1D1D1F]">{agent.name}</p>
                <p className="text-xs text-[#6E6E73]">
                  {agent.role} · {agent.specialization}
                </p>
              </div>
            </div>
            <span className="font-mono-num text-[11px] font-semibold text-[#6E6E73]">
              Illustrative Sample Profile
            </span>
          </div>

          {/* Core Agent Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="rounded-2xl bg-[#FFFFFF] border border-[#E8E8ED] p-3.5 space-y-1">
              <div className="flex items-center justify-between text-[11px] text-[#6E6E73]">
                <span>Total Viewings Managed</span>
                <CalendarCheck2 className="w-3.5 h-3.5 text-[#1D1D1F] shrink-0" aria-hidden="true" />
              </div>
              <p className="font-mono-num text-xl font-bold text-[#1D1D1F]">
                {agent.totalViewingsManaged}
              </p>
            </div>

            <div className="rounded-2xl bg-[#FFFFFF] border border-[#E8E8ED] p-3.5 space-y-1">
              <div className="flex items-center justify-between text-[11px] text-[#6E6E73]">
                <span>Average Conversion Time</span>
                <Clock3 className="w-3.5 h-3.5 text-[#1D1D1F] shrink-0" aria-hidden="true" />
              </div>
              <p className="font-mono-num text-xl font-bold text-[#1D1D1F]">
                {agent.averageConversionTime}
              </p>
            </div>

            <div className="rounded-2xl bg-[#FFFFFF] border border-[#E8E8ED] p-3.5 space-y-1">
              <div className="flex items-center justify-between text-[11px] text-[#6E6E73]">
                <span>First-Touch SLA</span>
                <UserCheck className="w-3.5 h-3.5 text-[#1D1D1F] shrink-0" aria-hidden="true" />
              </div>
              <p className="font-mono-num text-xl font-bold text-[#1D1D1F]">
                {agent.medianFirstTouch}
              </p>
            </div>

            <div className="rounded-2xl bg-[#FFFFFF] border border-[#E8E8ED] p-3.5 space-y-1">
              <div className="flex items-center justify-between text-[11px] text-[#6E6E73]">
                <span>Shortlist Approval</span>
                <ShieldCheck className="w-3.5 h-3.5 text-[#1D1D1F] shrink-0" aria-hidden="true" />
              </div>
              <p className="font-mono-num text-xl font-bold text-[#1D1D1F]">
                {agent.shortlistApprovalRate}
              </p>
            </div>
          </div>

          {/* D3 Bar Chart Section */}
          <div className="rounded-2xl bg-[#FFFFFF] border border-[#E8E8ED] p-4 sm:p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h4 className="font-display text-sm font-bold text-[#1D1D1F]">
                  {chartMode === 'viewings'
                    ? 'Weekly Total Viewings Managed (D3 Sample)'
                    : 'Average Stage Duration in Hours (D3 Sample)'}
                </h4>
                <p className="text-[11px] text-[#6E6E73]">
                  Illustrative agent performance curve rendered with D3.js
                </p>
              </div>

              <div
                role="group"
                aria-label="Toggle D3 agent chart dataset"
                className="inline-flex items-center p-0.5 rounded-xl bg-[#F5F5F7] border border-[#E8E8ED] self-start sm:self-auto"
              >
                <button
                  type="button"
                  aria-pressed={chartMode === 'viewings'}
                  onClick={() => setChartMode('viewings')}
                  className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    chartMode === 'viewings'
                      ? 'bg-[#1D1D1F] text-[#FFFFFF]'
                      : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                  }`}
                >
                  Viewings / Week
                </button>
                <button
                  type="button"
                  aria-pressed={chartMode === 'timing'}
                  onClick={() => setChartMode('timing')}
                  className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    chartMode === 'timing'
                      ? 'bg-[#1D1D1F] text-[#FFFFFF]'
                      : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                  }`}
                >
                  Conversion Speed
                </button>
              </div>
            </div>

            <div className="w-full overflow-x-auto">
              <svg
                ref={svgRef}
                role="img"
                aria-label={`D3 bar chart showing ${
                  chartMode === 'viewings' ? 'weekly viewings managed' : 'average conversion speed'
                } for ${agent.name}`}
                className="w-full h-auto min-w-[360px]"
              />
            </div>
          </div>

          <p className="text-[11px] text-[#6E6E73] leading-relaxed">
            Illustrative demonstration metrics: live advisor analytics track logged branch assignments, verified callbacks, and confirmed site visits once workspace onboarding completes.
          </p>
        </div>
      )}
    </GlassModal>
  );
}
