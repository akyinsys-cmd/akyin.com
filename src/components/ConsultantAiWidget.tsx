import { FormEvent, useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Compass,
  Loader2,
  RotateCcw,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { AppRoute } from '../data/akyinData';

interface ConsultantAiWidgetProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
}

interface SuggestedLink {
  label: string;
  route: string;
  note?: string;
}

interface ConsultantMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  suggestedLinks?: SuggestedLink[];
}

const STARTER_PROMPTS = [
  'Compare Meta Ads vs Lead Filtering',
  'Which calculators estimate ROI and GST?',
  'Best services for automotive dealerships',
] as const;

const WELCOME_MESSAGE: ConsultantMessage = {
  id: 'welcome-consultant',
  role: 'assistant',
  text: 'Ask about any AKYIN standalone service, transparent INR pricing, venture, or our 20 business tools. I will guide you directly to the right page or rate.',
  suggestedLinks: [
    { label: 'View Pricing & Rate Card', route: '/pricing' },
    { label: 'Open 20 Business Tools', route: '/tools' },
  ],
};

export function ConsultantAiWidget({ currentRoute, onNavigate }: ConsultantAiWidgetProps) {
  const shouldReduceMotion = useReducedMotion();
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [messages, setMessages] = useState<ConsultantMessage[]>([WELCOME_MESSAGE]);

  const containerRef = useRef<HTMLDivElement>(null);
  const scrollEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, []);

  useEffect(() => {
    if (isOpen) {
      scrollEndRef.current?.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
    }
  }, [messages, loading, isOpen, shouldReduceMotion]);

  if (currentRoute === '/admin') {
    return null;
  }

  const askConsultant = async (rawQuestion: string) => {
    const trimmed = rawQuestion.trim();
    if (!trimmed || loading) return;

    const userMsg: ConsultantMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const conversationHistory = messages
      .filter((m) => m.id !== 'welcome-consultant')
      .slice(-6)
      .map((m) => ({ role: m.role, text: m.text }));

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setErrorMsg('');
    setLoading(true);

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 18000);

    try {
      const response = await fetch('/api/consultant-ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          message: trimmed,
          currentRoute,
          history: conversationHistory,
        }),
      });

      const contentType = response.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        throw new Error(`Unexpected server response (HTTP ${response.status}).`);
      }

      const data = (await response.json().catch(() => ({}))) as {
        answer?: string;
        suggestedLinks?: SuggestedLink[];
        error?: string;
      };

      if (!response.ok || !data.answer) {
        throw new Error(data.error || 'Unable to generate Consultant AI guidance right now.');
      }

      const assistantMsg: ConsultantMessage = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        text: data.answer,
        suggestedLinks: Array.isArray(data.suggestedLinks) ? data.suggestedLinks : [],
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        setErrorMsg('Consultant AI timed out after 18 seconds. Please try a shorter question.');
      } else {
        setErrorMsg(
          err instanceof Error ? err.message : 'Unable to reach Consultant AI right now.'
        );
      }
    } finally {
      window.clearTimeout(timeoutId);
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void askConsultant(input);
  };

  const handleReset = () => {
    setMessages([WELCOME_MESSAGE]);
    setErrorMsg('');
    setInput('');
    inputRef.current?.focus();
  };

  return (
    <div
      ref={containerRef}
      className="fixed bottom-5 left-5 sm:bottom-7 sm:left-7 z-40 print:hidden flex flex-col items-start gap-2.5"
    >
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            role="dialog"
            aria-label="AKYIN Consultant AI"
            className="w-[calc(100vw-2.5rem)] sm:w-[390px] max-h-[78vh] flex flex-col liquid-glass-modal rounded-3xl overflow-hidden border border-white/90 shadow-[0_28px_72px_rgba(0,0,0,0.18)]"
          >
            {/* Header */}
            <div className="px-4 sm:px-5 py-3.5 bg-[#1D1D1F] text-white flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-8 h-8 rounded-full bg-white/12 flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4 text-white" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="font-display text-sm font-bold leading-tight truncate">
                    AKYIN Consultant AI
                  </p>
                  <p className="text-[11px] text-white/70 truncate">
                    Pricing · Services · 20 Business Tools
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={handleReset}
                  title="Reset conversation"
                  aria-label="Reset conversation"
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close Consultant AI"
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Conversation Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#F5F5F7]/85">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'} gap-1.5`}
                >
                  <div
                    className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-line ${
                      msg.role === 'user'
                        ? 'bg-[#1D1D1F] text-white rounded-br-sm'
                        : 'bg-white border border-[#E8E8ED] text-[#1D1D1F] rounded-bl-sm shadow-xs'
                    }`}
                  >
                    {msg.text}
                  </div>

                  {msg.role === 'assistant' &&
                    msg.suggestedLinks &&
                    msg.suggestedLinks.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 max-w-[92%]">
                        {msg.suggestedLinks.map((link) => (
                          <button
                            key={`${msg.id}-${link.route}`}
                            type="button"
                            onClick={() => {
                              onNavigate(link.route as AppRoute);
                              setIsOpen(false);
                            }}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white hover:bg-[#1D1D1F] text-[#1D1D1F] hover:text-white border border-[#E8E8ED] hover:border-[#1D1D1F] text-[11px] font-semibold transition-colors cursor-pointer"
                          >
                            <Compass className="w-3 h-3 shrink-0" aria-hidden="true" />
                            <span>{link.label}</span>
                            <ArrowUpRight className="w-3 h-3 shrink-0" aria-hidden="true" />
                          </button>
                        ))}
                      </div>
                    )}
                </div>
              ))}

              {loading && (
                <div className="flex justify-start">
                  <div className="inline-flex items-center gap-2 rounded-2xl rounded-bl-sm bg-white border border-[#E8E8ED] px-3.5 py-2.5 text-xs text-[#6E6E73] shadow-xs">
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-[#1D1D1F]" aria-hidden="true" />
                    <span>Checking AKYIN catalog &amp; tools...</span>
                  </div>
                </div>
              )}

              {errorMsg && (
                <div
                  role="alert"
                  className="rounded-2xl border border-[#FECDCA] bg-[#FEF3F2] px-3.5 py-2.5 text-xs text-[#B42318] space-y-1.5"
                >
                  <p className="font-semibold">Unable to answer right now</p>
                  <p>{errorMsg}</p>
                </div>
              )}

              {/* Quick Starter Prompts */}
              {messages.length <= 2 && !loading && (
                <div className="pt-1 space-y-1.5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.06em] text-[#6E6E73]">
                    Suggested Questions
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {STARTER_PROMPTS.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => void askConsultant(prompt)}
                        className="px-2.5 py-1.5 rounded-xl bg-white border border-[#E8E8ED] hover:border-[#1D1D1F] text-[11px] font-semibold text-[#1D1D1F] transition-colors cursor-pointer text-left"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div ref={scrollEndRef} />
            </div>

            {/* Input Form */}
            <form
              onSubmit={handleSubmit}
              className="p-3 bg-white border-t border-[#E8E8ED] flex items-center gap-2"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={loading}
                maxLength={800}
                placeholder="Ask about services, pricing, or tools..."
                aria-label="Ask AKYIN Consultant AI a question"
                className="flex-1 rounded-full border border-[#E8E8ED] bg-[#F5F5F7] px-3.5 py-2 text-xs text-[#1D1D1F] placeholder:text-[#6E6E73] focus:bg-white focus:outline-none focus:border-[#1D1D1F] disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Send question to Consultant AI"
                className="w-9 h-9 rounded-full bg-[#1D1D1F] hover:bg-[#3A3A3F] disabled:opacity-45 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <Send className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Compact Liquid-Glass Trigger Button */}
      <button
        type="button"
        onClick={() => {
          setIsOpen((prev) => !prev);
          window.setTimeout(() => inputRef.current?.focus(), 120);
        }}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Close Consultant AI assistant' : 'Open Consultant AI assistant'}
        className="h-11 px-4 rounded-full bg-[#1D1D1F] hover:bg-[#3A3A3F] text-white border border-white/25 text-xs font-semibold inline-flex items-center gap-2 shadow-[0_14px_34px_rgba(0,0,0,0.2)] hover:-translate-y-0.5 transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F]"
      >
        <Sparkles className="w-3.5 h-3.5 text-white" aria-hidden="true" />
        <span>{isOpen ? 'Close AI' : 'Consultant AI'}</span>
      </button>
    </div>
  );
}
