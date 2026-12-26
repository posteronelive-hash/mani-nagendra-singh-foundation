import { useEffect, useRef, useState, type TouchEvent } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, Download, X } from 'lucide-react';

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
  const [dragOffsetX, setDragOffsetX] = useState(0);
  const [slideDir, setSlideDir] = useState<'next' | 'prev' | null>(null);

  const isOpen = index !== null && photos.length > 0 && index >= 0 && index < photos.length;
  const hasMultiple = photos.length > 1;

  const goPrev = () => {
    if (index === null || !hasMultiple) return;
    setDragOffsetX(0);
    setSlideDir('prev');
    onChangeIndex((index - 1 + photos.length) % photos.length);
  };

  const goNext = () => {
    if (index === null || !hasMultiple) return;
    setDragOffsetX(0);
    setSlideDir('next');
    onChangeIndex((index + 1) % photos.length);
  };

  useEffect(() => {
    if (!isOpen || index === null) {
      setSlideDir(null);
      return;
    }
    setDragOffsetX(0);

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
        setSlideDir('next');
        onChangeIndex((index + 1) % photos.length);
      } else if (e.key === 'ArrowLeft' && hasMultiple) {
        e.stopPropagation();
        setSlideDir('prev');
        onChangeIndex((index - 1 + photos.length) % photos.length);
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

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    if (!hasMultiple || e.touches.length !== 1) return;
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
    setDragOffsetX(0);
  };

  const handleTouchMove = (e: TouchEvent<HTMLDivElement>) => {
    if (!hasMultiple || touchStartX.current === null || touchStartY.current === null) return;
    const dx = e.touches[0].clientX - touchStartX.current;
    const dy = e.touches[0].clientY - touchStartY.current;
    // Follow finger horizontally when swipe is horizontal
    if (Math.abs(dx) > Math.abs(dy) * 1.1) {
      setDragOffsetX(Math.max(-180, Math.min(180, dx)));
    }
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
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
    dragOffsetX !== 0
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
        <div className="flex items-center justify-between gap-2 text-white text-xs sm:text-sm">
          <div className="flex items-center gap-2.5">
            <span className="font-mono font-bold tabular-nums px-2.5 py-1 rounded bg-white/10">
              {index + 1} / {photos.length}
            </span>
            {hasMultiple && (
              <span className="sm:hidden text-[11px] text-white/75">
                {isHi ? '← स्वाइप करें →' : '← Swipe →'}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <a
              href={activePhoto.src}
              download={
                activePhoto.downloadName || `photo-${String(index + 1).padStart(2, '0')}.jpg`
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white/15 hover:bg-white/25 text-white font-semibold transition-colors"
            >
              <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{isHi ? 'डाउनलोड' : 'Download'}</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label={isHi ? 'फ़ोटो बंद करें' : 'Close photo'}
              className="w-9 h-9 inline-flex items-center justify-center rounded-md bg-white/15 hover:bg-white/25 text-white cursor-pointer transition-colors"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Swipeable animated stage */}
        <div
          className="relative flex items-center justify-center min-h-[42vh] touch-pan-y overflow-hidden rounded-lg"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={() => {
            touchStartX.current = null;
            touchStartY.current = null;
            setDragOffsetX(0);
          }}
        >
          {hasMultiple && (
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
              dragOffsetX !== 0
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

          {hasMultiple && (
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
