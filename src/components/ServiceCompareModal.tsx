import { useEffect } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Layers,
  Minus,
  Plus,
  RefreshCw,
  Shield,
  Sparkles,
  X,
} from 'lucide-react';
import { RateCardItem } from '../data/akyinData';
import { GlassButton } from './liquid-glass';

interface ServiceCompareModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedItems: RateCardItem[];
  onRemoveItem: (id: string) => void;
  onClearAll: () => void;
  onSelectForQuotation: (item: RateCardItem) => void;
  onStartEnquiry: (options: { category: string; vertical: string; enquiryType?: string }) => void;
}

interface EnrichedComparisonDetails {
  turnaround: string;
  revisions: string;
  deliverables: string[];
  adSpendPolicy: string;
  supportTerms: string;
}

function getComparisonDetails(item: RateCardItem): EnrichedComparisonDetails {
  const isMonthly = item.unit.toLowerCase().includes('month');
  const isAutomotive =
    item.category.toLowerCase().includes('auto') || item.service.toLowerCase().includes('auto');
  const isCreative =
    item.category.toLowerCase().includes('creative') ||
    item.category.toLowerCase().includes('design') ||
    item.service.toLowerCase().includes('logo') ||
    item.service.toLowerCase().includes('deck');
  const isMessaging =
    item.category.toLowerCase().includes('messaging') ||
    item.service.toLowerCase().includes('sms') ||
    item.service.toLowerCase().includes('whatsapp');
  const isTraining =
    item.category.toLowerCase().includes('training') ||
    item.category.toLowerCase().includes('consulting') ||
    item.service.toLowerCase().includes('coaching');

  let turnaround = '3–5 Business Days';
  let revisions = 'Up to 2 revision rounds';
  let adSpendPolicy = 'Not Applicable (Labor / Asset Only)';
  let supportTerms = 'Standard email & WhatsApp desk support';

  if (isMonthly) {
    turnaround = 'Immediate kick-off · Active monthly execution';
    revisions = 'Iterative revisions throughout active month';
    supportTerms = 'Weekly progress review & daily pipeline tracking';
  } else if (isMessaging) {
    turnaround = '24–48 Business Hours gateway setup';
    revisions = 'Template submission & provider approval included';
    supportTerms = 'Delivery logs & gateway testing support';
  } else if (isCreative) {
    turnaround = '2–3 Business Days initial concepts';
    revisions = '2 structured feedback rounds included';
    supportTerms = 'Source vector / layered file handoff';
  } else if (isTraining) {
    turnaround = 'Structured 4-week curriculum / On-demand';
    revisions = 'Roleplay audits & custom playbook updates';
    supportTerms = 'Direct founder-led coaching & evaluation';
  }

  if (item.service.toLowerCase().includes('meta') || item.service.toLowerCase().includes('lead')) {
    adSpendPolicy = '100% Direct to Meta/Google (0% Agency Markup)';
  }

  // Parse deliverables from notes or synthesize
  const deliverables = item.notes
    .split(';')
    .map((s) => s.trim())
    .filter(Boolean);

  if (deliverables.length === 1 && deliverables[0].includes('.')) {
    // Split on periods if multiple sentences
    const sub = deliverables[0]
      .split('.')
      .map((s) => s.trim())
      .filter((s) => s.length > 5);
    if (sub.length > 1) {
      return { turnaround, revisions, deliverables: sub, adSpendPolicy, supportTerms };
    }
  }

  if (deliverables.length === 0) {
    deliverables.push('Full standalone project deliverable as per scope agreement');
  }

  return { turnaround, revisions, deliverables, adSpendPolicy, supportTerms };
}

export function ServiceCompareModal({
  isOpen,
  onClose,
  selectedItems,
  onRemoveItem,
  onClearAll,
  onSelectForQuotation,
  onStartEnquiry,
}: ServiceCompareModalProps) {
  // Lock body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') onClose();
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        document.body.style.overflow = '';
        window.removeEventListener('keydown', handleKeyDown);
      };
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Service Comparison"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#1D1D1F]/50 backdrop-blur-md animate-in fade-in duration-200"
    >
      <div
        className="w-full max-w-5xl max-h-[90vh] bg-white rounded-3xl shadow-2xl border border-[#E8E8ED] flex flex-col overflow-hidden animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="p-6 border-b border-[#E8E8ED] flex items-center justify-between gap-4 bg-[#F5F5F7]">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                Side-by-Side Service Comparison
              </span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-[#1D1D1F] text-white font-mono-num font-bold">
                {selectedItems.length} of 3
              </span>
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-bold tracking-[-0.015em] text-[#1D1D1F]">
              Compare Features, Turnaround Times &amp; Standalone Costs
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClearAll}
              className="text-xs font-semibold text-[#6E6E73] hover:text-[#1D1D1F] px-2.5 py-1.5 rounded-lg hover:bg-[#E8E8ED] transition-colors cursor-pointer"
            >
              Clear All
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close comparison modal"
              className="w-9 h-9 rounded-full bg-white border border-[#E8E8ED] hover:bg-[#E8E8ED] flex items-center justify-center text-[#1D1D1F] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {selectedItems.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-[#F5F5F7] border border-[#E8E8ED] flex items-center justify-center mx-auto text-[#6E6E73]">
                <Layers className="w-6 h-6" />
              </div>
              <h3 className="font-display text-lg font-bold text-[#1D1D1F]">
                No Services Selected Yet
              </h3>
              <p className="text-sm text-[#6E6E73] max-w-md mx-auto">
                Check the compare box next to any service on the pricing schedule to review side-by-side features and deliverables.
              </p>
              <GlassButton variant="primary" size="sm" onClick={onClose}>
                Browse Rate Card
              </GlassButton>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-[#E8E8ED]">
                    <th className="py-4 px-4 w-1/4 text-xs font-semibold uppercase tracking-wider text-[#6E6E73] bg-[#F5F5F7]/50">
                      Criteria
                    </th>
                    {selectedItems.map((item) => (
                      <th
                        key={item.id}
                        className="py-4 px-4 align-top w-1/3 border-l border-[#E8E8ED] bg-white relative"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <span className="text-[10px] font-semibold uppercase tracking-wider text-[#6E6E73] block mb-1">
                              {item.category}
                            </span>
                            <h3 className="font-display text-base font-bold text-[#1D1D1F] leading-snug">
                              {item.service}
                            </h3>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.id)}
                            aria-label={`Remove ${item.service} from comparison`}
                            className="p-1 rounded-md text-[#8E8E93] hover:text-[#1D1D1F] hover:bg-[#F5F5F7] transition-colors"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </th>
                    ))}
                    {selectedItems.length < 3 && (
                      <th className="py-4 px-4 align-middle border-l border-[#E8E8ED] bg-[#F5F5F7]/30 text-center text-xs text-[#8E8E93] font-normal">
                        <div className="border border-dashed border-[#D1D1D6] rounded-2xl p-6 text-center space-y-2">
                          <Plus className="w-5 h-5 mx-auto text-[#8E8E93]" />
                          <span>Select {3 - selectedItems.length} more to compare</span>
                        </div>
                      </th>
                    )}
                  </tr>
                </thead>

                <tbody className="divide-y divide-[#E8E8ED]">
                  {/* Standalone Fee Row */}
                  <tr className="hover:bg-[#F5F5F7]/40 transition-colors">
                    <td className="py-4 px-4 font-semibold text-[#1D1D1F] bg-[#F5F5F7]/30 text-xs">
                      Standalone Fee
                    </td>
                    {selectedItems.map((item) => (
                      <td key={item.id} className="py-4 px-4 border-l border-[#E8E8ED]">
                        <div className="space-y-1">
                          <div className="text-xl font-bold font-mono-num text-[#1D1D1F]">
                            {item.fee}
                          </div>
                          <div className="text-xs text-[#6E6E73]">Per {item.unit}</div>
                          {item.lastQuarterFee && (
                            <div className="text-[11px] text-[#8E8E93]">
                              Q3 Reference: {item.lastQuarterFee}
                            </div>
                          )}
                        </div>
                      </td>
                    ))}
                    {selectedItems.length < 3 && (
                      <td className="border-l border-[#E8E8ED] bg-[#F5F5F7]/10" />
                    )}
                  </tr>

                  {/* Turnaround / Delivery Row */}
                  <tr className="hover:bg-[#F5F5F7]/40 transition-colors">
                    <td className="py-4 px-4 font-semibold text-[#1D1D1F] bg-[#F5F5F7]/30 text-xs">
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-[#6E6E73]" />
                        <span>Turnaround Time</span>
                      </div>
                    </td>
                    {selectedItems.map((item) => {
                      const details = getComparisonDetails(item);
                      return (
                        <td key={item.id} className="py-4 px-4 border-l border-[#E8E8ED]">
                          <div className="text-xs font-semibold text-[#1D1D1F]">
                            {details.turnaround}
                          </div>
                        </td>
                      );
                    })}
                    {selectedItems.length < 3 && (
                      <td className="border-l border-[#E8E8ED] bg-[#F5F5F7]/10" />
                    )}
                  </tr>

                  {/* Key Features & Deliverables Row */}
                  <tr className="hover:bg-[#F5F5F7]/40 transition-colors">
                    <td className="py-4 px-4 font-semibold text-[#1D1D1F] bg-[#F5F5F7]/30 text-xs align-top">
                      <div className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#6E6E73]" />
                        <span>Included Scope</span>
                      </div>
                    </td>
                    {selectedItems.map((item) => {
                      const details = getComparisonDetails(item);
                      return (
                        <td
                          key={item.id}
                          className="py-4 px-4 border-l border-[#E8E8ED] align-top"
                        >
                          <ul className="space-y-2 text-xs text-[#3A3A3F]">
                            {details.deliverables.map((deliv, dIdx) => (
                              <li key={dIdx} className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#1D1D1F] shrink-0 mt-1.5" />
                                <span className="leading-relaxed">{deliv}</span>
                              </li>
                            ))}
                          </ul>
                        </td>
                      );
                    })}
                    {selectedItems.length < 3 && (
                      <td className="border-l border-[#E8E8ED] bg-[#F5F5F7]/10" />
                    )}
                  </tr>

                  {/* Revisions & Feedback Row */}
                  <tr className="hover:bg-[#F5F5F7]/40 transition-colors">
                    <td className="py-4 px-4 font-semibold text-[#1D1D1F] bg-[#F5F5F7]/30 text-xs">
                      <div className="flex items-center gap-1.5">
                        <RefreshCw className="w-3.5 h-3.5 text-[#6E6E73]" />
                        <span>Revisions &amp; Edits</span>
                      </div>
                    </td>
                    {selectedItems.map((item) => {
                      const details = getComparisonDetails(item);
                      return (
                        <td key={item.id} className="py-4 px-4 border-l border-[#E8E8ED]">
                          <span className="text-xs text-[#3A3A3F]">{details.revisions}</span>
                        </td>
                      );
                    })}
                    {selectedItems.length < 3 && (
                      <td className="border-l border-[#E8E8ED] bg-[#F5F5F7]/10" />
                    )}
                  </tr>

                  {/* Ad Spend & Third-Party Media Policy */}
                  <tr className="hover:bg-[#F5F5F7]/40 transition-colors">
                    <td className="py-4 px-4 font-semibold text-[#1D1D1F] bg-[#F5F5F7]/30 text-xs">
                      <div className="flex items-center gap-1.5">
                        <Shield className="w-3.5 h-3.5 text-[#6E6E73]" />
                        <span>Media Spend Policy</span>
                      </div>
                    </td>
                    {selectedItems.map((item) => {
                      const details = getComparisonDetails(item);
                      return (
                        <td key={item.id} className="py-4 px-4 border-l border-[#E8E8ED]">
                          <span className="text-xs font-medium text-[#1D1D1F]">
                            {details.adSpendPolicy}
                          </span>
                        </td>
                      );
                    })}
                    {selectedItems.length < 3 && (
                      <td className="border-l border-[#E8E8ED] bg-[#F5F5F7]/10" />
                    )}
                  </tr>

                  {/* Direct Actions Row */}
                  <tr className="bg-[#F5F5F7]/60">
                    <td className="py-4 px-4 font-semibold text-[#1D1D1F] text-xs">Action</td>
                    {selectedItems.map((item) => (
                      <td key={item.id} className="py-4 px-4 border-l border-[#E8E8ED]">
                        <div className="flex flex-col gap-2">
                          <GlassButton
                            variant="primary"
                            size="sm"
                            className="w-full justify-center"
                            onClick={() => {
                              onSelectForQuotation(item);
                              onClose();
                            }}
                          >
                            <span>Add to Quote</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </GlassButton>
                          <GlassButton
                            variant="subtle"
                            size="sm"
                            className="w-full justify-center text-xs"
                            onClick={() => {
                              onStartEnquiry({
                                category: item.category,
                                vertical: 'AKYIN Marketing',
                                enquiryType: item.service,
                              });
                              onClose();
                            }}
                          >
                            <span>Direct Enquiry</span>
                          </GlassButton>
                        </div>
                      </td>
                    ))}
                    {selectedItems.length < 3 && (
                      <td className="border-l border-[#E8E8ED] bg-[#F5F5F7]/10" />
                    )}
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 sm:p-5 border-t border-[#E8E8ED] bg-[#F5F5F7] flex flex-wrap items-center justify-between gap-3 text-xs text-[#6E6E73]">
          <div>
            100% Standalone Commitments · Zero Forced Bundles · Direct Meta/Google Media Billing
          </div>
          <GlassButton variant="primary" size="sm" onClick={onClose}>
            Done Reviewing
          </GlassButton>
        </div>
      </div>
    </div>
  );
}

// Sticky Floating Comparison Dock at bottom of Pricing Page
interface CompareFloatingDockProps {
  selectedItems: RateCardItem[];
  onOpenCompare: () => void;
  onRemoveItem: (id: string) => void;
  onClearAll: () => void;
}

export function CompareFloatingDock({
  selectedItems,
  onOpenCompare,
  onRemoveItem,
  onClearAll,
}: CompareFloatingDockProps) {
  if (selectedItems.length === 0) return null;

  return (
    <div
      data-print-hide="true"
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 max-w-xl w-[92%] sm:w-auto bg-[#1D1D1F]/90 text-white rounded-2xl p-2.5 sm:p-3 shadow-2xl border border-white/10 backdrop-blur-xl flex items-center justify-between gap-3 animate-in slide-in-from-bottom-5 duration-300 print:hidden"
    >
      <div className="flex items-center gap-2 overflow-hidden">
        <span className="w-6 h-6 rounded-lg bg-white/15 flex items-center justify-center text-xs font-mono-num font-bold text-white shrink-0">
          {selectedItems.length}
        </span>
        <div className="hidden sm:flex items-center gap-1.5 overflow-hidden">
          {selectedItems.map((item) => (
            <span
              key={item.id}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/10 text-[11px] text-white/90 truncate max-w-[130px]"
            >
              <span className="truncate">{item.service}</span>
              <button
                type="button"
                onClick={() => onRemoveItem(item.id)}
                className="hover:text-white p-0.5"
                aria-label={`Remove ${item.service}`}
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
        </div>
        <span className="sm:hidden text-xs text-white/90 font-medium">
          {selectedItems.length} service{selectedItems.length > 1 ? 's' : ''} selected
        </span>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={onClearAll}
          className="text-xs text-white/60 hover:text-white px-2 py-1 rounded transition-colors cursor-pointer"
        >
          Clear
        </button>
        <button
          type="button"
          onClick={onOpenCompare}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white text-[#1D1D1F] text-xs font-bold transition-all duration-200 hover:bg-white/90 cursor-pointer shadow-sm"
        >
          <span>Compare ({selectedItems.length}/3)</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
