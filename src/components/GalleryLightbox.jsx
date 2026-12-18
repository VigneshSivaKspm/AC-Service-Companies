import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function GalleryLightbox({ items, activeIndex, onClose, onSelect }) {
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;
  const current = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onSelect((activeIndex + 1) % items.length);
      if (e.key === 'ArrowLeft') onSelect((activeIndex - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, activeIndex, items.length, onClose, onSelect]);

  if (!isOpen || !current) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Image preview: ${current.caption}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-arctic-midnight/90 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-arctic-navy shadow-elevated"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5 text-white">
          <div>
            <span className="font-tech text-xs uppercase tracking-wider text-aqua-mint">
              Illustrative Gallery ({activeIndex + 1} / {items.length})
            </span>
            <p className="font-heading text-base font-semibold">{current.caption}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close image preview"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 text-white transition-colors hover:bg-white/10"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="relative flex flex-1 items-center justify-center bg-arctic-midnight p-3 sm:p-5">
          <img
            src={current.image}
            alt={current.alt}
            className="max-h-[68vh] w-auto rounded-lg object-contain"
          />

          <button
            type="button"
            onClick={() => onSelect((activeIndex - 1 + items.length) % items.length)}
            aria-label="Previous gallery image"
            className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-arctic-midnight/75 text-white transition-colors hover:bg-arctic-blue"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={() => onSelect((activeIndex + 1) % items.length)}
            aria-label="Next gallery image"
            className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-arctic-midnight/75 text-white transition-colors hover:bg-arctic-blue"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <div className="border-t border-white/10 px-5 py-3 text-xs text-frost-white/75">
          Illustrative AC &amp; HVAC gallery image — for demonstration presentation only.
        </div>
      </div>
    </div>
  );
}
