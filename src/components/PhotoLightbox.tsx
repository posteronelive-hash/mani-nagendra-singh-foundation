import { useEffect, useRef, useState, type TouchEvent, type WheelEvent, type MouseEvent } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, Download, RotateCcw, X, ZoomIn, ZoomOut } from 'lucide-react';

export interface LightboxPhoto {
  src: string;
  caption: string;
  subCaption?: string;
  downloadName?: string;
}

interface PhotoLightboxProps {
  photos: LightboxPhoto[];
  index: number | null;
  lang: 'en' | 'hi';
  onChangeIndex: (nextIndex: number) => void;
  onClose: () => void;
}

const SWIPE_THRESHOLD_PX = 40;
const MIN_SCALE = 1;
const MAX_SCALE = 4;

const clampScale = (s: number) => Math.max(MIN_SCALE, Math.min(MAX_SCALE, s));
const getTouchDistance = (t1: React.Touch, t2: React.Touch) =>
  Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);

export function PhotoLightbox({
  photos,
  index,
  lang,
  onChangeIndex,
  onClose,
}: PhotoLightboxProps) {
  const isHi = lang === 'hi';
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const pinchStartDist = useRef<number | null>(null);
  const pinchStartScale = useRef<number>(1);
  const panStart = useRef<{ x: number; y: number; originX: number; originY: number } | null>(null);
  const lastTapTime = useRef<number>(0);

  const [dragOffsetX, setDragOffsetX] = useState(0);
  const [slideDir, setSlideDir] = useState<'next' | 'prev' | null>(null);
  const [scale, setScale] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDraggingPan, setIsDraggingPan] = useState(false);

  const isOpen = index !== null && photos.length > 0 && index >= 0 && index < photos.length;
  const hasMultiple = photos.length > 1;
  const isZoomed = scale > 1.01;

  const resetZoom = () => {
    setScale(1);
    setPan({ x: 0, y: 0 });
  };

  const adjustZoom = (delta: number) => {
    setScale((prev) => {
      const next = clampScale(Number((prev + delta).toFixed(2)));
      if (next <= 1.01) setPan({ x: 0, y: 0 });
      return next;
    });
  };

  const goPrev = () => {
    if (index === null || !hasMultiple) return;
    setDragOffsetX(0);
    resetZoom();
    setSlideDir('prev');
    onChangeIndex((index - 1 + photos.length) % photos.length);
  };

  const goNext = () => {
    if (index === null || !hasMultiple) return;
    setDragOffsetX(0);
    resetZoom();
    setSlideDir('next');
    onChangeIndex((index + 1) % photos.length);
  };

  useEffect(() => {
    if (!isOpen || index === null) {
      setSlideDir(null);
      resetZoom();
      return;
    }
    setDragOffsetX(0);
    resetZoom();

    // Preload adjacent photos so mobile slides feel instant
    if (hasMultiple) {
      const nextImg = new Image();
      nextImg.src = photos[(index + 1) % photos.length].src;
      const prevImg = new Image();
      prevImg.src = photos[(index - 1 + photos.length) % photos.length].src;
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowRight' && hasMultiple) {
        e.stopPropagation();
        resetZoom();
        setSlideDir('next');
        onChangeIndex((index + 1) % photos.length);
      } else if (e.key === 'ArrowLeft' && hasMultiple) {
        e.stopPropagation();
        resetZoom();
        setSlideDir('prev');
        onChangeIndex((index - 1 + photos.length) % photos.length);
      } else if (e.key === '+' || e.key === '=') {
        e.preventDefault();
        adjustZoom(0.5);
      } else if (e.key === '-') {
        e.preventDefault();
        adjustZoom(-0.5);
      } else if (e.key === '0') {
        e.preventDefault();
        resetZoom();
      }
    };

    // Lock body scroll while full-screen photo lightbox is open
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Capture phase so Escape closes the lightbox without closing the modal beneath it
    window.addEventListener('keydown', onKeyDown, true);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown, true);
    };
  }, [isOpen, index, hasMultiple, photos, onChangeIndex, onClose]);

  if (!isOpen || index === null || typeof document === 'undefined') return null;

  const activePhoto = photos[index];

  const handleWheel = (e: WheelEvent<HTMLDivElement>) => {
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.3 : -0.3;
    adjustZoom(delta);
  };

  const handleDoubleClick = () => {
    if (isZoomed) {
      resetZoom();
    } else {
      setScale(2.2);
      setPan({ x: 0, y: 0 });
    }
  };

  const handleMouseDown = (e: MouseEvent<HTMLDivElement>) => {
    if (!isZoomed) return;
    e.preventDefault();
    setIsDraggingPan(true);
    panStart.current = { x: e.clientX, y: e.clientY, originX: pan.x, originY: pan.y };
  };

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!isDraggingPan || !panStart.current) return;
    setPan({
      x: panStart.current.originX + (e.clientX - panStart.current.x),
      y: panStart.current.originY + (e.clientY - panStart.current.y),
    });
  };

  const handleMouseUp = () => {
    setIsDraggingPan(false);
    panStart.current = null;
  };

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    // Two-finger pinch-to-zoom
    if (e.touches.length === 2) {
      pinchStartDist.current = getTouchDistance(e.touches[0], e.touches[1]);
      pinchStartScale.current = scale;
      touchStartX.current = null;
      touchStartY.current = null;
      panStart.current = null;
      return;
    }

    if (e.touches.length !== 1) return;

    // Double-tap to toggle zoom
    const now = Date.now();
    if (now - lastTapTime.current < 280) {
      handleDoubleClick();
      lastTapTime.current = 0;
      return;
    }
    lastTapTime.current = now;

    // One-finger pan when zoomed in
    if (isZoomed) {
      setIsDraggingPan(true);
      panStart.current = {
        x: e.touches[0].clientX,
        y: e.touches[0].clientY,
        originX: pan.x,
        originY: pan.y,
      };
      return;
    }

    if (!hasMultiple) return;
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
    setDragOffsetX(0);
  };

  const handleTouchMove = (e: TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 2 && pinchStartDist.current !== null) {
      const dist = getTouchDistance(e.touches[0], e.touches[1]);
      const next = clampScale((dist / pinchStartDist.current) * pinchStartScale.current);
      setScale(next);
      if (next <= 1.01) setPan({ x: 0, y: 0 });
      return;
    }

    if (isZoomed && panStart.current && e.touches.length === 1) {
      setPan({
        x: panStart.current.originX + (e.touches[0].clientX - panStart.current.x),
        y: panStart.current.originY + (e.touches[0].clientY - panStart.current.y),
      });
      return;
    }

    if (!hasMultiple || touchStartX.current === null || touchStartY.current === null) return;
    const dx = e.touches[0].clientX - touchStartX.current;
    const dy = e.touches[0].clientY - touchStartY.current;
    // Follow finger horizontally when swipe is horizontal
    if (Math.abs(dx) > Math.abs(dy) * 1.1) {
      setDragOffsetX(Math.max(-180, Math.min(180, dx)));
    }
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (pinchStartDist.current !== null && e.touches.length < 2) {
      pinchStartDist.current = null;
      return;
    }

    if (isZoomed || panStart.current) {
      setIsDraggingPan(false);
      panStart.current = null;
      return;
    }

    if (!hasMultiple || touchStartX.current === null || touchStartY.current === null) {
      setDragOffsetX(0);
      return;
    }
    const endTouch = e.changedTouches[0];
    const dx = endTouch.clientX - touchStartX.current;
    const dy = endTouch.clientY - touchStartY.current;

    touchStartX.current = null;
    touchStartY.current = null;
    setDragOffsetX(0);

    if (Math.abs(dx) >= SWIPE_THRESHOLD_PX && Math.abs(dx) > Math.abs(dy) * 1.1) {
      if (dx < 0) {
        goNext();
      } else {
        goPrev();
      }
    }
  };

  const slideClass =
    dragOffsetX !== 0 || isZoomed
      ? ''
      : slideDir === 'next'
        ? 'lightbox-slide-next'
        : slideDir === 'prev'
          ? 'lightbox-slide-prev'
          : '';

  // Render via portal directly under document.body so parent modals (backdrop-filter / overflow) never trap it
  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={isHi ? 'फ़ोटो प्रीव्यू' : 'Photo Preview'}
      className="fixed inset-0 z-[120] bg-black/95 backdrop-blur-xs flex flex-col items-center justify-center p-3 sm:p-5 select-none animate-[popupFadeIn_160ms_ease-out]"
      onClick={(e) => {
        e.stopPropagation();
        onClose();
      }}
    >
      <div
        className="max-w-5xl w-full flex flex-col gap-3 max-h-[96vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-2 text-white text-xs sm:text-sm flex-wrap">
          <div className="flex items-center gap-2">
            <span className="font-mono font-bold tabular-nums px-2.5 py-1 rounded bg-white/10">
              {index + 1} / {photos.length}
            </span>
            {hasMultiple && !isZoomed && (
              <span className="sm:hidden text-[11px] text-white/75">
                {isHi ? '← स्वाइप →' : '← Swipe →'}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Zoom Controls */}
            <div className="inline-flex items-center rounded-md bg-white/15 overflow-hidden">
              <button
                type="button"
                onClick={() => adjustZoom(-0.5)}
                disabled={scale <= MIN_SCALE}
                aria-label={isHi ? 'ज़ूम आउट' : 'Zoom out'}
                className="w-8 h-8 sm:w-9 sm:h-9 inline-flex items-center justify-center hover:bg-white/20 disabled:opacity-40 cursor-pointer transition-colors"
              >
                <ZoomOut className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={resetZoom}
                aria-label={isHi ? 'ज़ूम रीसेट करें' : 'Reset zoom'}
                className="px-2 h-8 sm:h-9 text-[11px] font-mono font-bold hover:bg-white/20 cursor-pointer transition-colors border-x border-white/15 tabular-nums"
              >
                {Math.round(scale * 100)}%
              </button>
              <button
                type="button"
                onClick={() => adjustZoom(0.5)}
                disabled={scale >= MAX_SCALE}
                aria-label={isHi ? 'ज़ूम इन' : 'Zoom in'}
                className="w-8 h-8 sm:w-9 sm:h-9 inline-flex items-center justify-center hover:bg-white/20 disabled:opacity-40 cursor-pointer transition-colors"
              >
                <ZoomIn className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {isZoomed && (
              <button
                type="button"
                onClick={resetZoom}
                aria-label={isHi ? 'मूल आकार' : 'Reset size'}
                className="hidden sm:inline-flex items-center gap-1 px-2.5 h-9 rounded-md bg-white/15 hover:bg-white/25 text-white text-xs font-semibold cursor-pointer transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{isHi ? 'रीसेट' : 'Reset'}</span>
              </button>
            )}

            <a
              href={activePhoto.src}
              download={
                activePhoto.downloadName || `photo-${String(index + 1).padStart(2, '0')}.jpg`
              }
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 h-8 sm:h-9 rounded-md bg-white/15 hover:bg-white/25 text-white font-semibold transition-colors"
            >
              <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">{isHi ? 'डाउनलोड' : 'Download'}</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label={isHi ? 'फ़ोटो बंद करें' : 'Close photo'}
              className="w-8 h-8 sm:w-9 sm:h-9 inline-flex items-center justify-center rounded-md bg-white/15 hover:bg-white/25 text-white cursor-pointer transition-colors"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Swipeable & Zoomable animated stage */}
        <div
          className={`relative flex items-center justify-center min-h-[42vh] overflow-hidden rounded-lg ${
            isZoomed ? 'touch-none cursor-grab active:cursor-grabbing' : 'touch-pan-y'
          }`}
          onWheel={handleWheel}
          onDoubleClick={handleDoubleClick}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={() => {
            touchStartX.current = null;
            touchStartY.current = null;
            pinchStartDist.current = null;
            panStart.current = null;
            setIsDraggingPan(false);
            setDragOffsetX(0);
          }}
        >
          {hasMultiple && !isZoomed && (
            <button
              type="button"
              onClick={goPrev}
              aria-label={isHi ? 'पिछली फ़ोटो' : 'Previous photo'}
              className="absolute left-1.5 sm:left-3 z-10 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/65 hover:bg-black/85 border border-white/25 text-white inline-flex items-center justify-center cursor-pointer transition-colors shadow-lg"
            >
              <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" />
            </button>
          )}

          <div
            key={index}
            style={
              isZoomed
                ? {
                    transform: `translate(${pan.x}px, ${pan.y}px) scale(${scale})`,
                    transition: isDraggingPan ? 'none' : 'transform 160ms ease-out',
                  }
                : dragOffsetX !== 0
                  ? {
                      transform: `translateX(${dragOffsetX}px)`,
                      opacity: Math.max(0.55, 1 - Math.abs(dragOffsetX) / 420),
                    }
                  : undefined
            }
            className={`w-full flex items-center justify-center will-change-transform ${slideClass}`}
          >
            <img
              src={activePhoto.src}
              alt={activePhoto.caption}
              referrerPolicy="no-referrer"
              draggable={false}
              className="max-h-[73vh] w-auto max-w-full object-contain rounded-lg shadow-2xl mx-auto"
            />
          </div>

          {hasMultiple && !isZoomed && (
            <button
              type="button"
              onClick={goNext}
              aria-label={isHi ? 'अगली फ़ोटो' : 'Next photo'}
              className="absolute right-1.5 sm:right-3 z-10 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/65 hover:bg-black/85 border border-white/25 text-white inline-flex items-center justify-center cursor-pointer transition-colors shadow-lg"
            >
              <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Caption */}
        <div className="text-center px-2">
          <p
            className={`text-xs sm:text-sm font-semibold text-white/95 leading-snug ${
              isHi ? 'font-devanagari' : ''
            }`}
          >
            {activePhoto.caption}
          </p>
          {activePhoto.subCaption && (
            <p className="mt-0.5 text-[11px] sm:text-xs text-white/65">
              {activePhoto.subCaption}
            </p>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}
