import { useCallback, useEffect, useRef, useState } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  FileText,
  Maximize2,
  Minimize2,
  Move,
  RotateCcw,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { PresentationDeckConfig } from '../data/presentationDecks';
import { GlassButton, GlassPanel } from './liquid-glass';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

interface PresentationViewerProps {
  sectionId?: string;
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  decks: PresentationDeckConfig[];
  initialDeckId?: PresentationDeckConfig['id'];
  backgroundClass?: string;
}

type ViewMode = 'canvas' | 'native';

function getDeckPalette(deckId: PresentationDeckConfig['id']) {
  if (deckId === 'all-businesses') {
    return {
      // Teal / Mint / Aqua / Soft Coral identity
      accentText: 'text-[#0F766E]',
      accentBadgeBg: 'bg-[#14B8A6]/12 border-[#14B8A6]/25 text-[#0F766E]',
      accentRing: 'border-[#0F766E] ring-1 ring-[#14B8A6]/25',
      accentTopBar: 'from-[#0D9488] via-[#2DD4BF] to-[#FB7185]',
      accentPillBg: 'bg-[#0F766E] text-white',
      accentLink: 'text-[#0F766E] hover:text-[#115E59]',
      accentSurfaceTint: 'from-[#F0FDFA]/80 via-white to-[#FFF1F2]/50',
    };
  }
  return {
    // Lavender / Soft Purple / Peach identity
    accentText: 'text-[#6D28D9]',
    accentBadgeBg: 'bg-[#8B5CF6]/12 border-[#8B5CF6]/25 text-[#6D28D9]',
    accentRing: 'border-[#6D28D9] ring-1 ring-[#8B5CF6]/25',
    accentTopBar: 'from-[#7C3AED] via-[#A78BFA] to-[#FDBA74]',
    accentPillBg: 'bg-[#6D28D9] text-white',
    accentLink: 'text-[#6D28D9] hover:text-[#5B21B6]',
    accentSurfaceTint: 'from-[#F5F3FF]/80 via-white to-[#FFF7ED]/60',
  };
}

export function PresentationViewer({
  sectionId = 'presentation-viewer',
  eyebrow = 'Official 11-Slide Presentation Viewer',
  heading = 'Explore Our Company Presentation',
  subheading = 'Browse every slide of the official 11-slide presentation directly, zoom in, expand to full-screen reader mode, open in a new tab, or download the PDF.',
  decks,
  initialDeckId,
  backgroundClass = 'bg-[#F5F5F7]',
}: PresentationViewerProps) {
  const [selectedDeckId, setSelectedDeckId] = useState<PresentationDeckConfig['id']>(
    initialDeckId ?? decks[0]?.id ?? 'all-businesses'
  );
  const activeDeck = decks.find((d) => d.id === selectedDeckId) ?? decks[0];
  const palette = getDeckPalette(activeDeck.id);

  const [activeSlide, setActiveSlide] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(activeDeck.slides.length || 11);
  const [zoom, setZoom] = useState<number>(1);
  const [viewMode, setViewMode] = useState<ViewMode>('canvas');
  const [isFullscreen, setIsFullscreen] = useState(false);

  const [pdfDoc, setPdfDoc] = useState<pdfjsLib.PDFDocumentProxy | null>(null);
  const [loadingPdf, setLoadingPdf] = useState<boolean>(true);
  const [pdfError, setPdfError] = useState<string>('');
  const [downloading, setDownloading] = useState<boolean>(false);

  const inlineCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const stageScrollRef = useRef<HTMLDivElement | null>(null);
  const viewerRootRef = useRef<HTMLDivElement | null>(null);
  const wasNativeFsRef = useRef<boolean>(false);
  const renderTaskRef = useRef<pdfjsLib.RenderTask | null>(null);
  const renderSequenceRef = useRef<number>(0);

  // Switch deck resets to slide 1 & default zoom
  const handleSelectDeck = (deckId: PresentationDeckConfig['id']) => {
    setSelectedDeckId(deckId);
    setActiveSlide(1);
    setZoom(1);
  };

  // Helper to safely cancel an active render task before cleanup or re-render
  const cancelActiveRender = useCallback(async () => {
    const currentTask = renderTaskRef.current;
    if (!currentTask) return;
    renderTaskRef.current = null;
    try {
      currentTask.cancel();
      await currentTask.promise.catch(() => {});
    } catch {
      // Ignore already cancelled or completed render tasks
    }
  }, []);

  // Load PDF document whenever activeDeck.pdfUrl changes
  useEffect(() => {
    let cancelled = false;
    let loadedDoc: pdfjsLib.PDFDocumentProxy | null = null;

    setLoadingPdf(true);
    setPdfError('');
    setPdfDoc(null);

    const loadingTask = pdfjsLib.getDocument({
      url: activeDeck.pdfUrl,
      disableAutoFetch: false,
    });

    const loadTimeoutId = window.setTimeout(() => {
      if (cancelled) return;
      void loadingTask.destroy();
      setPdfError('Presentation preview timed out; switch to PDF Frame or Download PDF.');
      setLoadingPdf(false);
    }, 15000);

    loadingTask.promise
      .then((doc) => {
        window.clearTimeout(loadTimeoutId);
        if (cancelled) {
          void loadingTask.destroy().catch(() => {});
          return;
        }
        setPdfDoc(doc);
        setTotalPages(doc.numPages);
        setActiveSlide((prev) => Math.min(Math.max(1, prev), doc.numPages));
        setLoadingPdf(false);
      })
      .catch((err) => {
        window.clearTimeout(loadTimeoutId);
        if (cancelled) return;
        console.error('Failed to load PDF presentation:', err);
        setPdfError('Interactive slide rendering unavailable; switch to PDF Frame or Download PDF.');
        setLoadingPdf(false);
      });

    return () => {
      cancelled = true;
      renderSequenceRef.current += 1;
      window.clearTimeout(loadTimeoutId);
      void cancelActiveRender().then(() => {
        void loadingTask.destroy().catch(() => {});
      });
    };
  }, [activeDeck.pdfUrl, cancelActiveRender]);

  // Sync browser Fullscreen API state with React UI
  useEffect(() => {
    const onFullscreenChange = () => {
      const isNativeActive = document.fullscreenElement === viewerRootRef.current;
      if (isNativeActive) {
        wasNativeFsRef.current = true;
        setIsFullscreen(true);
      } else if (wasNativeFsRef.current) {
        wasNativeFsRef.current = false;
        setIsFullscreen(false);
      }
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  const toggleFullscreen = useCallback(async () => {
    const targetEl = viewerRootRef.current;
    if (!isFullscreen) {
      if (targetEl?.requestFullscreen) {
        try {
          await targetEl.requestFullscreen();
        } catch {
          // Graceful CSS full-viewport expansion when nested iframe blocks native Fullscreen API
        }
      }
      setIsFullscreen(true);
      return;
    }

    if (document.fullscreenElement && document.exitFullscreen) {
      try {
        await document.exitFullscreen();
      } catch {
        // Ignore if already exited
      }
    }
    setIsFullscreen(false);
  }, [isFullscreen]);

  // Lock body scroll and listen for Escape when full-viewport reader is active
  useEffect(() => {
    if (!isFullscreen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onWindowKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        if (document.fullscreenElement && document.exitFullscreen) {
          void document.exitFullscreen().catch(() => {});
        }
        setIsFullscreen(false);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setActiveSlide((prev) => (prev <= 1 ? totalPages : prev - 1));
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setActiveSlide((prev) => (prev >= totalPages ? 1 : prev + 1));
      }
    };

    window.addEventListener('keydown', onWindowKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onWindowKeyDown);
    };
  }, [isFullscreen, totalPages]);

  // Paint a PDF page onto the stage canvas safely without overlapping renders
  const renderPageToCanvas = useCallback(
    async (
      doc: pdfjsLib.PDFDocumentProxy,
      pageNum: number,
      canvas: HTMLCanvasElement,
      zoomLevel: number,
      fullscreenMode: boolean
    ) => {
      const mySeq = ++renderSequenceRef.current;
      await cancelActiveRender();
      if (mySeq !== renderSequenceRef.current) return;

      try {
        const page = await doc.getPage(pageNum);
        if (mySeq !== renderSequenceRef.current) return;

        const scrollBox = stageScrollRef.current;
        const containerWidth =
          scrollBox?.clientWidth ||
          canvas.parentElement?.clientWidth ||
          (fullscreenMode ? window.innerWidth - 48 : 960);
        const baseViewport = page.getViewport({ scale: 1 });

        let fitScale: number;
        if (fullscreenMode) {
          const containerHeight =
            scrollBox?.clientHeight || Math.max(window.innerHeight - 230, 320);
          const widthScale = (containerWidth - 24) / baseViewport.width;
          const heightScale = (containerHeight - 24) / baseViewport.height;
          fitScale = Math.max(0.5, Math.min(widthScale, heightScale));
        } else {
          fitScale = Math.max(0.45, (containerWidth - 4) / baseViewport.width);
        }

        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const targetScale = fitScale * zoomLevel;

        const viewport = page.getViewport({ scale: targetScale * dpr });
        canvas.width = Math.floor(viewport.width);
        canvas.height = Math.floor(viewport.height);
        canvas.style.width = `${Math.floor(viewport.width / dpr)}px`;
        canvas.style.height = `${Math.floor(viewport.height / dpr)}px`;

        const ctx = canvas.getContext('2d');
        if (!ctx || mySeq !== renderSequenceRef.current) return;

        const task = page.render({
          canvasContext: ctx,
          viewport,
          canvas,
        });
        renderTaskRef.current = task;
        await task.promise;
        if (renderTaskRef.current === task) {
          renderTaskRef.current = null;
        }
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : String(err);
        if (
          !msg.includes('Rendering cancelled') &&
          !msg.includes('worker was destroyed')
        ) {
          console.error('PDF page render error:', err);
        }
      }
    },
    [cancelActiveRender]
  );

  // Paint stage canvas on slide, zoom, mode, or fullscreen transitions
  useEffect(() => {
    if (!pdfDoc || viewMode !== 'canvas' || !inlineCanvasRef.current) return;
    const rafId = window.requestAnimationFrame(() => {
      if (!inlineCanvasRef.current) return;
      void renderPageToCanvas(
        pdfDoc,
        activeSlide,
        inlineCanvasRef.current,
        zoom,
        isFullscreen
      );
    });
    return () => {
      window.cancelAnimationFrame(rafId);
      renderSequenceRef.current += 1;
    };
  }, [pdfDoc, activeSlide, zoom, viewMode, isFullscreen, renderPageToCanvas]);

  // Re-render on window resize so canvas stays fitted smoothly
  useEffect(() => {
    if (!pdfDoc) return;
    const onResize = () => {
      if (viewMode === 'canvas' && inlineCanvasRef.current) {
        void renderPageToCanvas(
          pdfDoc,
          activeSlide,
          inlineCanvasRef.current,
          zoom,
          isFullscreen
        );
      }
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [pdfDoc, activeSlide, zoom, viewMode, isFullscreen, renderPageToCanvas]);

  const prevSlide = () => {
    setActiveSlide((prev) => (prev <= 1 ? totalPages : prev - 1));
  };

  const nextSlide = () => {
    setActiveSlide((prev) => (prev >= totalPages ? 1 : prev + 1));
  };

  const handleDownloadPdf = async () => {
    if (downloading) return;
    setDownloading(true);
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch(activeDeck.pdfUrl, { signal: controller.signal });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const contentType = response.headers.get('content-type') || '';
      if (contentType.includes('text/html')) {
        throw new Error('Unexpected HTML response instead of PDF');
      }
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = blobUrl;
      a.download = activeDeck.downloadFilename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.setTimeout(() => URL.revokeObjectURL(blobUrl), 5000);
    } catch {
      const a = document.createElement('a');
      a.href = activeDeck.pdfUrl;
      a.download = activeDeck.downloadFilename;
      document.body.appendChild(a);
      a.click();
      a.remove();
    } finally {
      window.clearTimeout(timeoutId);
      setDownloading(false);
    }
  };

  const currentMeta =
    activeDeck.slides[activeSlide - 1] ?? {
      slide: activeSlide,
      title: activeDeck.title,
      subtitle: activeDeck.description,
    };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (isFullscreen) return;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      prevSlide();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      nextSlide();
    }
  };

  const viewerContent = (
    <div
      className={
        isFullscreen ? 'flex flex-col flex-1 min-h-0 gap-4' : 'space-y-6'
      }
    >
      {/* Deck Identity Gradient Accent Bar */}
      <div className={`h-1.5 w-full rounded-full bg-gradient-to-r ${palette.accentTopBar} shrink-0`} />

      {/* Liquid-Glass Control Bar */}
      <div className="liquid-glass-nav rounded-2xl px-3.5 py-3 flex flex-wrap items-center justify-between gap-3 border border-white/80 shrink-0">
        <div className="flex flex-wrap items-center gap-2.5 min-w-0">
          <span
            className={`font-mono-num tabular-nums text-xs sm:text-sm font-bold px-3.5 py-1.5 rounded-xl whitespace-nowrap ${palette.accentPillBg}`}
          >
            Slide {activeSlide} of {totalPages}
          </span>
          <div className="flex flex-wrap items-center gap-2 min-w-0 text-xs text-[#6E6E73]">
            <span className="font-semibold text-[#1D1D1F] shrink-0">{activeDeck.label}</span>
            <span
              title={activeDeck.downloadFilename}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/80 border border-[#E8E8ED] font-mono-num text-[11px] font-medium text-[#1D1D1F] max-w-[210px] sm:max-w-[300px]"
            >
              <FileText className="w-3 h-3 text-[#6E6E73] shrink-0" aria-hidden="true" />
              <span className="truncate">{activeDeck.downloadFilename}</span>
            </span>
            <span className="font-mono-num tabular-nums inline-flex items-center px-2.5 py-1 rounded-lg bg-white/80 border border-[#E8E8ED] text-[11px] font-semibold text-[#1D1D1F] whitespace-nowrap">
              {totalPages} {totalPages === 1 ? 'Page' : 'Pages'}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* View Mode Switcher */}
          <div
            role="group"
            aria-label="Presentation render mode"
            className="inline-flex p-1 rounded-xl bg-white/90 border border-[#E8E8ED]"
          >
            <button
              type="button"
              onClick={() => setViewMode('canvas')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap ${
                viewMode === 'canvas'
                  ? 'bg-[#1D1D1F] text-white'
                  : 'text-[#6E6E73] hover:text-[#1D1D1F]'
              }`}
            >
              Slide Reader
            </button>
            <button
              type="button"
              onClick={() => setViewMode('native')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap ${
                viewMode === 'native'
                  ? 'bg-[#1D1D1F] text-white'
                  : 'text-[#6E6E73] hover:text-[#1D1D1F]'
              }`}
            >
              PDF Frame
            </button>
          </div>

          {/* Zoom Controls (accessible on both mobile and desktop) */}
          {viewMode === 'canvas' && (
            <div className="inline-flex items-center gap-1 bg-white/90 border border-[#E8E8ED] rounded-xl px-1.5 py-1">
              <button
                type="button"
                aria-label="Zoom out"
                disabled={zoom <= 0.75}
                onClick={() => setZoom((z) => Math.max(0.75, Number((z - 0.25).toFixed(2))))}
                className="p-1.5 rounded-lg text-[#1D1D1F] hover:bg-[#F5F5F7] disabled:opacity-40 cursor-pointer"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <span className="font-mono-num tabular-nums text-xs font-semibold px-1.5 text-[#1D1D1F]">
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                aria-label="Zoom in"
                disabled={zoom >= 1.75}
                onClick={() => setZoom((z) => Math.min(1.75, Number((z + 0.25).toFixed(2))))}
                className="p-1.5 rounded-lg text-[#1D1D1F] hover:bg-[#F5F5F7] disabled:opacity-40 cursor-pointer"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
              {zoom !== 1 && (
                <button
                  type="button"
                  aria-label="Reset zoom"
                  onClick={() => setZoom(1)}
                  className="p-1.5 rounded-lg text-[#6E6E73] hover:text-[#1D1D1F] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          )}

          {/* Prev / Next */}
          <GlassButton variant="glass" size="sm" onClick={prevSlide} ariaLabel="Previous slide">
            <ChevronLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Previous</span>
          </GlassButton>
          <GlassButton variant="glass" size="sm" onClick={nextSlide} ariaLabel="Next slide">
            <span className="hidden sm:inline">Next</span>
            <ChevronRight className="w-4 h-4" />
          </GlassButton>

          {/* Fullscreen Toggle */}
          <GlassButton
            variant={isFullscreen ? 'primary' : 'glass'}
            size="sm"
            onClick={() => {
              void toggleFullscreen();
            }}
            ariaLabel={
              isFullscreen
                ? 'Exit full-screen presentation viewer'
                : 'Expand presentation viewer to full screen'
            }
          >
            {isFullscreen ? (
              <Minimize2 className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            <span className={isFullscreen ? 'inline' : 'hidden md:inline'}>
              {isFullscreen ? 'Exit Fullscreen' : 'Full Screen'}
            </span>
          </GlassButton>

          {/* Open PDF in New Tab */}
          <a
            href={activeDeck.pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-white/90 border border-[#E8E8ED] text-[#1D1D1F] hover:bg-[#F5F5F7] transition-colors shadow-2xs cursor-pointer whitespace-nowrap shrink-0"
          >
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden lg:inline">Open in New Tab</span>
          </a>

          {/* Download Button */}
          <GlassButton
            type="button"
            variant="primary"
            size="sm"
            onClick={handleDownloadPdf}
            disabled={downloading}
            ariaLabel={`Download ${activeDeck.downloadFilename}`}
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{downloading ? 'Downloading...' : 'Download'}</span>
          </GlassButton>
        </div>
      </div>

      {/* Presentation Stage */}
      {viewMode === 'canvas' ? (
        <div
          className={
            isFullscreen ? 'flex flex-col flex-1 min-h-0 gap-3' : 'space-y-4'
          }
        >
          <div
            className={`rounded-2xl border border-[#1D1D1F]/10 ring-1 ring-[#1D1D1F]/[0.03] bg-[#FFFFFF] overflow-hidden shadow-[0_2px_10px_rgba(0,0,0,0.03)] ${
              isFullscreen ? 'flex flex-col flex-1 min-h-0' : ''
            }`}
          >
            <div className="bg-[#F5F5F7]/85 backdrop-blur-md border-b border-[#1D1D1F]/8 px-3.5 py-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#6E6E73] shrink-0">
              <div className="inline-flex items-center gap-2">
                <Move className="w-3.5 h-3.5 text-[#1D1D1F]/70 shrink-0" aria-hidden="true" />
                <span>
                  <span className="font-semibold text-[#1D1D1F]">
                    {totalPages}-Slide Presentation Viewer:
                  </span>{' '}
                  {zoom > 1
                    ? 'Scroll to inspect slide details'
                    : 'Zoom in or navigate slides seamlessly'}
                </span>
              </div>
              <div className="inline-flex items-center gap-2 font-mono-num tabular-nums text-[11px] text-[#1D1D1F]">
                <span>Zoom {Math.round(zoom * 100)}%</span>
                {zoom === 1 && (
                  <button
                    type="button"
                    onClick={() => setZoom(1.25)}
                    className={`font-sans font-semibold hover:underline cursor-pointer ${palette.accentLink}`}
                  >
                    Zoom 125%
                  </button>
                )}
              </div>
            </div>

            <div
              ref={stageScrollRef}
              className={`relative bg-[#FFFFFF] overflow-auto ${
                isFullscreen ? 'flex-1 min-h-0 flex p-2 sm:p-4' : 'max-h-[72vh]'
              }`}
            >
              {loadingPdf && (
                <div className="aspect-[16/9] w-full flex flex-col items-center justify-center gap-3 p-8 text-center bg-gradient-to-br from-[#F5F5F7] to-[#E8E8ED]/50">
                  <div className="w-8 h-8 rounded-full border-2 border-[#1D1D1F]/20 border-t-[#1D1D1F] animate-spin" />
                  <p className="text-sm font-medium text-[#6E6E73]">
                    Loading {activeDeck.label} ({totalPages} slides)...
                  </p>
                </div>
              )}

              {!loadingPdf && pdfError && (
                <div className="aspect-[16/9] w-full bg-gradient-to-br from-[#F5F5F7] to-[#E8E8ED] p-8 sm:p-12 flex flex-col justify-between">
                  <div className="flex items-center justify-between text-xs text-[#6E6E73]">
                    <span>
                      Slide {activeSlide} · {activeDeck.label}
                    </span>
                    <span className="font-mono-num font-bold">{totalPages} Slides Total</span>
                  </div>
                  <div className="space-y-3 my-auto max-w-2xl">
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#1D1D1F]">
                      {currentMeta.title}
                    </h3>
                    <p className="text-base text-[#6E6E73] leading-relaxed">
                      {currentMeta.subtitle}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setViewMode('native')}
                      className="px-4 py-2 rounded-xl bg-white border border-[#E8E8ED] text-xs font-semibold text-[#1D1D1F] cursor-pointer"
                    >
                      Switch to PDF Frame
                    </button>
                    <button
                      type="button"
                      onClick={handleDownloadPdf}
                      className="px-4 py-2 rounded-xl bg-[#1D1D1F] text-white text-xs font-semibold cursor-pointer"
                    >
                      Download Full PDF
                    </button>
                  </div>
                </div>
              )}

              <div
                className={`flex justify-center items-center ${
                  isFullscreen ? 'min-h-0 m-auto' : 'min-h-[240px]'
                } ${loadingPdf || pdfError ? 'hidden' : 'block'}`}
              >
                <canvas
                  ref={inlineCanvasRef}
                  className="block max-w-none mx-auto"
                  aria-label={`${activeDeck.label} Slide ${activeSlide}`}
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-1 shrink-0">
            <div className="min-w-0">
              <p className="font-display text-sm font-bold text-[#1D1D1F] truncate">
                {currentMeta.title}
              </p>
              <p className="text-xs text-[#6E6E73] truncate">{currentMeta.subtitle}</p>
            </div>
            <div className="flex items-center gap-4 shrink-0">
              <a
                href={activeDeck.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1.5 text-xs font-semibold whitespace-nowrap ${palette.accentLink}`}
              >
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Open PDF in New Tab</span>
              </a>
              <a
                href={activeDeck.pdfUrl}
                download={activeDeck.downloadFilename}
                className={`inline-flex items-center gap-1.5 text-xs font-semibold whitespace-nowrap ${palette.accentLink}`}
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Direct PDF Link</span>
              </a>
            </div>
          </div>
        </div>
      ) : (
        <div
          className={`rounded-2xl border border-[#1D1D1F]/10 ring-1 ring-[#1D1D1F]/[0.03] overflow-hidden bg-white shadow-[0_2px_10px_rgba(0,0,0,0.03)] ${
            isFullscreen ? 'flex-1 min-h-0 flex flex-col' : ''
          }`}
        >
          <div className="bg-[#F5F5F7]/85 backdrop-blur-md border-b border-[#1D1D1F]/8 px-3.5 py-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#6E6E73] shrink-0">
            <div className="inline-flex items-center gap-2">
              <Move className="w-3.5 h-3.5 text-[#1D1D1F]/70 shrink-0" aria-hidden="true" />
              <span>
                <span className="font-semibold text-[#1D1D1F]">Embedded PDF Reader:</span>{' '}
                Scroll pages directly inside the document frame
              </span>
            </div>
            <span className="font-mono-num tabular-nums text-[11px] text-[#1D1D1F]">
              Slide {activeSlide} of {totalPages}
            </span>
          </div>
          <iframe
            key={`${activeDeck.pdfUrl}-${activeSlide}`}
            src={`${activeDeck.pdfUrl}#page=${activeSlide}&view=FitH`}
            title={`${activeDeck.title} — Slide ${activeSlide}`}
            className={
              isFullscreen
                ? 'w-full flex-1 min-h-0 border-0'
                : 'w-full h-[520px] sm:h-[620px] border-0'
            }
          />
        </div>
      )}

      {/* Slide Quick-Jump Strip (1–11) */}
      <div className="space-y-1.5 pt-1 shrink-0">
        <div className="flex items-center justify-between text-xs text-[#6E6E73]">
          <span>
            Jump to slide (1–{totalPages}) · Use Left/Right arrow keys
            {isFullscreen ? ' · Press Esc to exit' : ''}
          </span>
          <span className="font-mono-num tabular-nums font-semibold">
            {activeSlide} / {totalPages}
          </span>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
          {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((slideNum) => {
            const isActive = activeSlide === slideNum;
            return (
              <button
                key={slideNum}
                type="button"
                onClick={() => setActiveSlide(slideNum)}
                aria-label={`Go to slide ${slideNum}`}
                aria-current={isActive ? 'page' : undefined}
                className={`min-w-[38px] px-3 py-1.5 rounded-xl text-xs font-mono-num tabular-nums font-bold transition-all shrink-0 cursor-pointer ${
                  isActive
                    ? `${palette.accentPillBg} shadow-xs`
                    : 'bg-white text-[#6E6E73] hover:bg-white/80 hover:text-[#1D1D1F] border border-[#E8E8ED]'
                }`}
              >
                {slideNum}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );

  return (
    <section
      id={sectionId}
      className={`py-20 lg:py-28 ${backgroundClass} border-t border-[#E8E8ED]`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
            {eyebrow}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#1D1D1F] text-balance">
            {heading}
          </h2>
          <p className="text-base text-[#6E6E73] leading-relaxed">{subheading}</p>
        </div>

        {/* Deck Selector */}
        {decks.length > 1 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
            {decks.map((deck) => {
              const selected = deck.id === activeDeck.id;
              const deckPalette = getDeckPalette(deck.id);
              return (
                <button
                  key={deck.id}
                  type="button"
                  onClick={() => handleSelectDeck(deck.id)}
                  className={`text-left rounded-2xl p-5 transition-all cursor-pointer border bg-gradient-to-br ${
                    selected
                      ? `liquid-glass-panel ${deckPalette.accentRing} shadow-md ${deckPalette.accentSurfaceTint}`
                      : 'bg-white/75 from-white to-white border-[#E8E8ED] hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`inline-flex items-center gap-2 text-xs font-semibold px-2.5 py-0.5 rounded-full border ${deckPalette.accentBadgeBg}`}
                    >
                      <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{deck.badge}</span>
                    </span>
                    <span
                      className={`text-[11px] font-semibold ${
                        selected ? 'text-[#1D1D1F]' : 'text-[#6E6E73]'
                      }`}
                    >
                      {selected ? 'Active Deck' : 'Select Deck'}
                    </span>
                  </div>
                  <p className="font-display text-base sm:text-lg font-bold text-[#1D1D1F] mt-2">
                    {deck.label}
                  </p>
                  <p className="text-xs text-[#6E6E73] mt-1 line-clamp-2">
                    {deck.description}
                  </p>
                </button>
              );
            })}
          </div>
        )}

        {/* Viewer Container */}
        <div
          ref={viewerRootRef}
          tabIndex={0}
          onKeyDown={handleKeyDown}
          aria-label={`${activeDeck.title} presentation viewer`}
          role={isFullscreen ? 'dialog' : undefined}
          aria-modal={isFullscreen ? true : undefined}
          className={
            isFullscreen
              ? 'fixed inset-0 z-[70] w-screen h-[100dvh] bg-[#1D1D1F]/92 backdrop-blur-2xl p-3 sm:p-5 flex flex-col focus-visible:outline-none'
              : 'rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F]/20'
          }
        >
          {isFullscreen ? (
            <div className="flex-1 min-h-0 flex flex-col rounded-2xl sm:rounded-3xl bg-[#F5F5F7] border border-white/25 p-4 sm:p-6 shadow-2xl overflow-hidden">
              {viewerContent}
            </div>
          ) : (
            <GlassPanel className="p-5 sm:p-8">{viewerContent}</GlassPanel>
          )}
        </div>
      </div>
    </section>
  );
}
