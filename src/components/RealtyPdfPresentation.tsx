import { useCallback, useEffect, useRef, useState } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import {
  ArrowDownToLine,
  ChevronLeft,
  ChevronRight,
  FileText,
  Maximize2,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { REALTY_12_SLIDE_SPEC } from '../data/akyinData';
import { useMarket } from '../context/MarketContext';
import { EditorialReveal } from './EditorialReveal';
import { GlassButton, GlassModal, GlassPanel } from './liquid-glass';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

export function RealtyPdfPresentation() {
  const { isUae } = useMarket();

  const [modalOpen, setModalOpen] = useState(false);
  const [viewerMode, setViewerMode] = useState<'canvas' | 'frame'>('canvas');
  const [activePage, setActivePage] = useState(1);
  const [totalPages, setTotalPages] = useState(12);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [loadingDoc, setLoadingDoc] = useState(true);
  const [renderError, setRenderError] = useState('');
  const [pdfDoc, setPdfDoc] = useState<pdfjsLib.PDFDocumentProxy | null>(null);

  const coverCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const coverTaskRef = useRef<pdfjsLib.RenderTask | null>(null);
  const inlineCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const inlineTaskRef = useRef<pdfjsLib.RenderTask | null>(null);
  const modalCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const modalTaskRef = useRef<pdfjsLib.RenderTask | null>(null);

  const cancelTask = useCallback(async (taskRef: { current: pdfjsLib.RenderTask | null }) => {
    const task = taskRef.current;
    if (!task) return;
    taskRef.current = null;
    try {
      task.cancel();
      await task.promise.catch(() => {});
    } catch {
      // Ignore cancellation errors during rapid transitions
    }
  }, []);

  // Load the 12-slide PDF once for cover preview, inline responsive reader, and fullscreen modal
  useEffect(() => {
    let cancelled = false;
    setLoadingDoc(true);
    setRenderError('');

    const docTask = pdfjsLib.getDocument({ url: REALTY_12_SLIDE_SPEC.pdfPath });
    docTask.promise
      .then((doc) => {
        if (cancelled) {
          void docTask.destroy().catch(() => {});
          return;
        }
        setPdfDoc(doc);
        setTotalPages(doc.numPages || 12);
        setLoadingDoc(false);
      })
      .catch(() => {
        if (cancelled) return;
        setRenderError('Slide canvas unavailable in this browser. Switch to Embedded PDF or use Download PDF.');
        setLoadingDoc(false);
      });

    return () => {
      cancelled = true;
      void cancelTask(coverTaskRef);
      void cancelTask(inlineTaskRef);
      void cancelTask(modalTaskRef);
      void docTask.destroy().catch(() => {});
    };
  }, [cancelTask]);

  // Render crisp Slide 1 high-quality cover preview
  useEffect(() => {
    if (!pdfDoc) return;
    let cancelled = false;

    const renderCover = async () => {
      await cancelTask(coverTaskRef);
      const canvas = coverCanvasRef.current;
      if (!canvas || cancelled) return;

      try {
        const page = await pdfDoc.getPage(1);
        if (cancelled) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const dpr = typeof window !== 'undefined' ? Math.min(window.devicePixelRatio || 1, 2) : 1;
        const baseViewport = page.getViewport({ scale: 1 });
        const targetWidth = 760 * dpr;
        const scale = targetWidth / baseViewport.width;
        const viewport = page.getViewport({ scale });
        canvas.width = viewport.width;
        canvas.height = viewport.height;

        const task = page.render({ canvasContext: ctx, viewport, canvas });
        coverTaskRef.current = task;
        await task.promise;
        coverTaskRef.current = null;
      } catch {
        // Ignore cancellation or restricted canvas context
      }
    };

    void renderCover();
    return () => {
      cancelled = true;
      void cancelTask(coverTaskRef);
    };
  }, [pdfDoc, cancelTask]);

  // Render active slide inside the inline responsive PDF viewer
  useEffect(() => {
    if (!pdfDoc || viewerMode !== 'canvas') return;
    let cancelled = false;

    const renderInlinePage = async () => {
      await cancelTask(inlineTaskRef);
      const canvas = inlineCanvasRef.current;
      if (!canvas || cancelled) return;

      try {
        const page = await pdfDoc.getPage(activePage);
        if (cancelled) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const dpr = typeof window !== 'undefined' ? Math.min(window.devicePixelRatio || 1, 2) : 1;
        const baseViewport = page.getViewport({ scale: 1 });
        const scale = (960 / baseViewport.width) * zoomLevel * dpr;
        const viewport = page.getViewport({ scale });
        canvas.width = viewport.width;
        canvas.height = viewport.height;

        const task = page.render({ canvasContext: ctx, viewport, canvas });
        inlineTaskRef.current = task;
        await task.promise;
        inlineTaskRef.current = null;
      } catch {
        // Ignore cancellation during rapid navigation
      }
    };

    void renderInlinePage();
    return () => {
      cancelled = true;
      void cancelTask(inlineTaskRef);
    };
  }, [pdfDoc, viewerMode, activePage, zoomLevel, cancelTask]);

  // Render active slide inside the optional fullscreen reader modal
  useEffect(() => {
    if (!modalOpen || !pdfDoc || viewerMode !== 'canvas') return;
    let cancelled = false;

    const renderModalPage = async () => {
      await cancelTask(modalTaskRef);
      const canvas = modalCanvasRef.current;
      if (!canvas || cancelled) return;

      try {
        const page = await pdfDoc.getPage(activePage);
        if (cancelled) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const dpr = typeof window !== 'undefined' ? Math.min(window.devicePixelRatio || 1, 2) : 1;
        const baseViewport = page.getViewport({ scale: 1 });
        const scale = (1040 / baseViewport.width) * zoomLevel * dpr;
        const viewport = page.getViewport({ scale });
        canvas.width = viewport.width;
        canvas.height = viewport.height;

        const task = page.render({ canvasContext: ctx, viewport, canvas });
        modalTaskRef.current = task;
        await task.promise;
        modalTaskRef.current = null;
      } catch {
        // Ignore cancellation during rapid modal page changes
      }
    };

    void renderModalPage();
    return () => {
      cancelled = true;
      void cancelTask(modalTaskRef);
    };
  }, [modalOpen, pdfDoc, viewerMode, activePage, zoomLevel, cancelTask]);

  const slideNumbers = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <section
      id="realty-presentation"
      aria-label="Realty Platform Presentation"
      className="py-20 lg:py-24 bg-[#FFFFFF] border-b border-[#E8E8ED]"
    >
      <EditorialReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <GlassPanel className="rounded-3xl p-6 sm:p-10 bg-[#F5F5F7] border border-[#E8E8ED] space-y-8">
          {/* Top Row: High-Quality Slide 1 Cover Preview + Section Metadata & Download */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden bg-[#FFFFFF] border border-[#E8E8ED] shadow-sm aspect-[16/9]">
                <canvas
                  ref={coverCanvasRef}
                  aria-label="High-quality cover preview of the twelve-slide AKYIN Realty India and UAE presentation"
                  className="w-full h-full object-contain bg-[#FFFFFF]"
                />
                {loadingDoc && (
                  <div className="absolute inset-0 flex items-center justify-center bg-[#FFFFFF]/85 text-xs font-medium text-[#6E6E73]">
                    Rendering cover preview...
                  </div>
                )}
                <div className="absolute bottom-3 left-3 right-3 rounded-xl bg-[#FFFFFF]/92 backdrop-blur-md border border-[#E8E8ED] px-3.5 py-2 flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-[#1D1D1F] flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Cover Preview · Slide 01</span>
                  </span>
                  <span className="font-mono-num text-[#6E6E73]">
                    {totalPages} Slides · {isUae ? 'UAE (AED)' : 'India (INR)'}
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                  AKYIN Realty · Official 12-Slide Deck · {REALTY_12_SLIDE_SPEC.marketsLabel}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#1D1D1F] text-balance">
                  Realty Platform Presentation
                </h2>
                <p className="text-sm sm:text-base text-[#6E6E73] leading-relaxed">
                  Review the full twelve-slide AKYIN Realty architecture covering India (INR) and UAE (AED) property workflows, customer profiles, lead-to-viewing handovers, AI calling controls, authorised property matching, multi-agency governance, and 6-phase deployment.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-[#6E6E73]">
                <span className="font-semibold text-[#1D1D1F]">
                  Active Market View: {isUae ? '🇦🇪 UAE (AED)' : '🇮🇳 India (INR)'}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-num font-semibold text-[#1D1D1F]">
                  {totalPages} Slides · PDF Document
                </span>
                <span aria-hidden="true">·</span>
                <span>Human-Controlled Agent Handover</span>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={REALTY_12_SLIDE_SPEC.pdfPath}
                  download={REALTY_12_SLIDE_SPEC.pdfFileName}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-sm font-semibold bg-[#1D1D1F] hover:bg-[#3A3A3F] text-[#FFFFFF] transition-all shadow-xs"
                >
                  <ArrowDownToLine className="w-4 h-4" aria-hidden="true" />
                  <span>Download PDF</span>
                </a>

                <GlassButton
                  variant="glass"
                  size="lg"
                  onClick={() => setModalOpen(true)}
                >
                  <Maximize2 className="w-4 h-4" aria-hidden="true" />
                  <span>Open Fullscreen Reader</span>
                </GlassButton>
              </div>
            </div>
          </div>

          {/* Embedded Responsive PDF Viewer Inside Section */}
          <div className="rounded-2xl bg-[#FFFFFF] border border-[#E8E8ED] overflow-hidden shadow-xs">
            {/* Responsive Embedded Viewer Controls */}
            <div className="px-4 sm:px-5 py-3.5 border-b border-[#E8E8ED] bg-[#FBFBFD] flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#F5F5F7] border border-[#E8E8ED]">
                <button
                  type="button"
                  onClick={() => setViewerMode('canvas')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    viewerMode === 'canvas'
                      ? 'bg-[#1D1D1F] text-[#FFFFFF]'
                      : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                  }`}
                >
                  Slide Reader
                </button>
                <button
                  type="button"
                  onClick={() => setViewerMode('frame')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    viewerMode === 'frame'
                      ? 'bg-[#1D1D1F] text-[#FFFFFF]'
                      : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                  }`}
                >
                  Embedded PDF
                </button>
              </div>

              {viewerMode === 'canvas' && (
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    disabled={activePage <= 1}
                    onClick={() => setActivePage((p) => Math.max(1, p - 1))}
                    className="p-2 rounded-lg bg-[#F5F5F7] border border-[#E8E8ED] text-[#1D1D1F] disabled:opacity-40 cursor-pointer"
                    aria-label="Previous Slide"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="font-mono-num text-xs font-semibold text-[#1D1D1F] px-2">
                    Slide {activePage} / {totalPages}
                  </span>
                  <button
                    type="button"
                    disabled={activePage >= totalPages}
                    onClick={() => setActivePage((p) => Math.min(totalPages, p + 1))}
                    className="p-2 rounded-lg bg-[#F5F5F7] border border-[#E8E8ED] text-[#1D1D1F] disabled:opacity-40 cursor-pointer"
                    aria-label="Next Slide"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setZoomLevel((z) => Math.max(0.7, Number((z - 0.15).toFixed(2))))}
                    className="p-2 rounded-lg bg-[#F5F5F7] border border-[#E8E8ED] text-[#1D1D1F] cursor-pointer"
                    aria-label="Zoom Out"
                  >
                    <ZoomOut className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setZoomLevel((z) => Math.min(1.6, Number((z + 0.15).toFixed(2))))}
                    className="p-2 rounded-lg bg-[#F5F5F7] border border-[#E8E8ED] text-[#1D1D1F] cursor-pointer"
                    aria-label="Zoom In"
                  >
                    <ZoomIn className="w-4 h-4" />
                  </button>
                </div>
              )}

              <div className="flex items-center gap-2">
                <a
                  href={REALTY_12_SLIDE_SPEC.pdfPath}
                  download={REALTY_12_SLIDE_SPEC.pdfFileName}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#F5F5F7] border border-[#E8E8ED] text-[#1D1D1F] hover:bg-[#E8E8ED] transition-colors"
                >
                  <ArrowDownToLine className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Save PDF</span>
                </a>
              </div>
            </div>

            {/* Responsive Embedded PDF Viewport */}
            {viewerMode === 'canvas' ? (
              <div className="p-3 sm:p-5 bg-[#F5F5F7] space-y-4">
                <div className="min-h-[280px] sm:min-h-[420px] lg:min-h-[500px] max-h-[68vh] overflow-auto rounded-xl bg-[#FFFFFF] border border-[#E8E8ED] p-2 sm:p-4 flex items-center justify-center">
                  {loadingDoc ? (
                    <p className="py-16 text-sm text-[#6E6E73]">
                      Loading 12-slide Realty Platform Presentation...
                    </p>
                  ) : renderError ? (
                    <div className="py-12 text-center space-y-3 max-w-md">
                      <p className="text-sm text-[#6E6E73]">{renderError}</p>
                      <button
                        type="button"
                        onClick={() => setViewerMode('frame')}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1D1D1F] text-[#FFFFFF] text-xs font-semibold cursor-pointer"
                      >
                        Switch to Embedded PDF View
                      </button>
                    </div>
                  ) : (
                    <canvas
                      ref={inlineCanvasRef}
                      aria-label={`Slide ${activePage} of ${totalPages} — Realty Platform Presentation`}
                      className="max-w-full h-auto rounded-lg shadow-xs bg-[#FFFFFF]"
                    />
                  )}
                </div>

                {/* Quick 12-Slide Stepper */}
                <div
                  role="navigation"
                  aria-label="Presentation slide selector"
                  className="flex flex-wrap items-center justify-center gap-1.5"
                >
                  {slideNumbers.map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setActivePage(num)}
                      aria-current={activePage === num ? 'step' : undefined}
                      className={`font-mono-num min-w-[2.1rem] px-2 py-1 rounded-lg text-[11px] font-semibold transition-all cursor-pointer ${
                        activePage === num
                          ? 'bg-[#1D1D1F] text-[#FFFFFF]'
                          : 'bg-[#FFFFFF] border border-[#E8E8ED] text-[#6E6E73] hover:text-[#1D1D1F]'
                      }`}
                    >
                      {String(num).padStart(2, '0')}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="w-full h-[420px] sm:h-[540px] lg:h-[620px] bg-[#FFFFFF]">
                <iframe
                  src={`${REALTY_12_SLIDE_SPEC.pdfPath}#view=FitH`}
                  title="Realty Platform Presentation Embedded PDF Viewer"
                  className="w-full h-full border-0"
                />
              </div>
            )}
          </div>
        </GlassPanel>
      </EditorialReveal>

      {/* Optional Fullscreen Interactive Presentation Reader Modal */}
      <GlassModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={`Realty Platform Presentation (${REALTY_12_SLIDE_SPEC.marketsLabel})`}
        maxWidthClass="max-w-5xl"
      >
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#E8E8ED]">
            <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#F5F5F7] border border-[#E8E8ED]">
              <button
                type="button"
                onClick={() => setViewerMode('canvas')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  viewerMode === 'canvas'
                    ? 'bg-[#1D1D1F] text-[#FFFFFF]'
                    : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                }`}
              >
                Slide Reader
              </button>
              <button
                type="button"
                onClick={() => setViewerMode('frame')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  viewerMode === 'frame'
                    ? 'bg-[#1D1D1F] text-[#FFFFFF]'
                    : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                }`}
              >
                Embedded PDF
              </button>
            </div>

            {viewerMode === 'canvas' && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={activePage <= 1}
                  onClick={() => setActivePage((p) => Math.max(1, p - 1))}
                  className="p-2 rounded-lg bg-[#F5F5F7] border border-[#E8E8ED] text-[#1D1D1F] disabled:opacity-40 cursor-pointer"
                  aria-label="Previous Slide"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="font-mono-num text-xs font-semibold text-[#1D1D1F] px-2">
                  Slide {activePage} / {totalPages}
                </span>
                <button
                  type="button"
                  disabled={activePage >= totalPages}
                  onClick={() => setActivePage((p) => Math.min(totalPages, p + 1))}
                  className="p-2 rounded-lg bg-[#F5F5F7] border border-[#E8E8ED] text-[#1D1D1F] disabled:opacity-40 cursor-pointer"
                  aria-label="Next Slide"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setZoomLevel((z) => Math.max(0.7, Number((z - 0.15).toFixed(2))))}
                  className="p-2 rounded-lg bg-[#F5F5F7] border border-[#E8E8ED] text-[#1D1D1F] cursor-pointer"
                  aria-label="Zoom Out"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setZoomLevel((z) => Math.min(1.6, Number((z + 0.15).toFixed(2))))}
                  className="p-2 rounded-lg bg-[#F5F5F7] border border-[#E8E8ED] text-[#1D1D1F] cursor-pointer"
                  aria-label="Zoom In"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
              </div>
            )}

            <a
              href={REALTY_12_SLIDE_SPEC.pdfPath}
              download={REALTY_12_SLIDE_SPEC.pdfFileName}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-[#1D1D1F] text-[#FFFFFF] hover:bg-[#3A3A3F] transition-colors"
            >
              <ArrowDownToLine className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Download PDF</span>
            </a>
          </div>

          {viewerMode === 'canvas' ? (
            <div className="bg-[#F5F5F7] rounded-2xl border border-[#E8E8ED] p-3 sm:p-4 max-h-[68vh] overflow-auto flex items-center justify-center">
              {loadingDoc ? (
                <p className="py-16 text-sm text-[#6E6E73]">Loading 12-slide presentation...</p>
              ) : renderError ? (
                <div className="py-12 text-center space-y-3 max-w-md">
                  <p className="text-sm text-[#6E6E73]">{renderError}</p>
                  <a
                    href={REALTY_12_SLIDE_SPEC.pdfPath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1D1D1F] text-[#FFFFFF] text-xs font-semibold"
                  >
                    Open PDF in Browser Tab
                  </a>
                </div>
              ) : (
                <canvas
                  ref={modalCanvasRef}
                  className="max-w-full h-auto rounded-lg shadow-sm bg-[#FFFFFF]"
                />
              )}
            </div>
          ) : (
            <div className="rounded-2xl overflow-hidden border border-[#E8E8ED] bg-[#FFFFFF] h-[68vh]">
              <iframe
                src={`${REALTY_12_SLIDE_SPEC.pdfPath}#view=FitH`}
                title="Realty Platform Presentation Fullscreen Viewer"
                className="w-full h-full border-0"
              />
            </div>
          )}
        </div>
      </GlassModal>
    </section>
  );
}
