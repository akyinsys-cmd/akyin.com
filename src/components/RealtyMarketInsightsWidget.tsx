import { useEffect, useState } from 'react';
import { ExternalLink, Globe2, RefreshCw } from 'lucide-react';
import { GlassButton, GlassPanel } from './liquid-glass';
import { sanitizeHref, sanitizeTextInput } from '../utils/security';

interface SourceItem {
  title: string;
  uri: string;
}

export function RealtyMarketInsightsWidget() {
  const [insights, setInsights] = useState<string>('');
  const [sources, setSources] = useState<SourceItem[]>([]);
  const [fetchedAt, setFetchedAt] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');

  const fetchInsights = async () => {
    setLoading(true);
    setError('');
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 15000);
    try {
      const res = await fetch('/api/realty/market-insights', { signal: controller.signal });
      const contentType = res.headers.get('content-type') || '';
      if (contentType.includes('text/html')) {
        throw new Error(`Unexpected HTML response from API (HTTP ${res.status}).`);
      }
      const data = await res.json().catch(() => null);
      if (res.ok && data && data.ok && typeof data.insights === 'string') {
        setInsights(data.insights);
        const safeSources = Array.isArray(data.sources)
          ? data.sources
              .filter(
                (src: unknown): src is SourceItem =>
                  Boolean(src) &&
                  typeof src === 'object' &&
                  typeof (src as SourceItem).uri === 'string' &&
                  sanitizeHref((src as SourceItem).uri, '#', false) !== '#'
              )
              .map((src: SourceItem) => ({
                title: sanitizeTextInput(src.title || src.uri, 140, false),
                uri: sanitizeHref(src.uri, '#', false),
              }))
          : [];
        setSources(safeSources);
        setFetchedAt(data.fetchedAt ? new Date(data.fetchedAt).toLocaleTimeString() : '');
      } else {
        setError(data?.error || 'Failed to retrieve real-time market insights.');
      }
    } catch (err: unknown) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        setError('Request timed out while retrieving real estate market insights.');
      } else {
        setError(err instanceof Error ? err.message : 'Network error fetching market insights.');
      }
    } finally {
      window.clearTimeout(timeoutId);
      setLoading(false);
    }
  };

  useEffect(() => {
    void fetchInsights();
  }, []);

  return (
    <section
      id="realty-market-insights"
      className="py-16 lg:py-20 bg-[#F5F5F7] border-b border-[#E8E8ED]"
      aria-labelledby="market-insights-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
              <Globe2 className="w-3.5 h-3.5 text-[#1D1D1F]" aria-hidden="true" />
              <span>Google Search Grounding · Live Market Intelligence</span>
            </div>
            <h2
              id="market-insights-heading"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#1D1D1F]"
            >
              Real-Time Real Estate Market Insights — India &amp; UAE.
            </h2>
            <p className="text-xs sm:text-sm text-[#6E6E73] leading-relaxed">
              Powered by live web grounding to keep property investors and agency directors updated on latest residential demand, price trajectories, and regulatory developments.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {fetchedAt && (
              <span className="text-[11px] font-mono-num text-[#6E6E73]">
                Updated: {fetchedAt}
              </span>
            )}
            <GlassButton
              variant="glass"
              size="sm"
              onClick={fetchInsights}
              disabled={loading}
              className="cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} aria-hidden="true" />
              <span>Refresh Feed</span>
            </GlassButton>
          </div>
        </div>

        <GlassPanel className="p-6 sm:p-8 bg-white border border-[#E8E8ED] rounded-3xl shadow-sm space-y-6">
          {loading ? (
            <div className="py-16 text-center space-y-3">
              <div className="w-8 h-8 rounded-full border-2 border-[#1D1D1F] border-t-transparent animate-spin mx-auto" />
              <p className="text-xs font-medium text-[#6E6E73]">
                Querying live search groundings for India &amp; UAE real estate updates...
              </p>
            </div>
          ) : error ? (
            <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-xs text-red-700 space-y-2">
              <p className="font-bold">Unable to load live insights</p>
              <p>{error}</p>
              <button
                type="button"
                onClick={fetchInsights}
                className="underline font-semibold cursor-pointer"
              >
                Retry
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="prose prose-sm max-w-none text-[#1D1D1F] text-xs sm:text-sm leading-relaxed whitespace-pre-line font-medium">
                {insights}
              </div>

              {sources.length > 0 && (
                <div className="pt-4 border-t border-[#E8E8ED] space-y-2">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                    Grounded Source Citations
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {sources.map((src, i) => {
                      const safeUri = sanitizeHref(src.uri, '#', false);
                      if (safeUri === '#') return null;
                      return (
                        <a
                          key={i}
                          href={safeUri}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 py-1.5 rounded-xl bg-[#F5F5F7] border border-[#E8E8ED] text-[11px] font-semibold text-[#1D1D1F] hover:bg-[#E8E8ED] transition-colors flex items-center gap-1.5 truncate max-w-xs"
                        >
                          <span className="truncate">{src.title}</span>
                          <ExternalLink className="w-3 h-3 shrink-0 text-[#6E6E73]" aria-hidden="true" />
                        </a>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}
        </GlassPanel>
      </div>
    </section>
  );
}
