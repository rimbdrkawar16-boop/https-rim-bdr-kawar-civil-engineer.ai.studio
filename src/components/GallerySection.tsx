import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Maximize2, X } from 'lucide-react';
import { GALLERY_ITEMS, GalleryItem } from '../data/portfolioData';
import { ArchitecturalImage } from './ArchitecturalImage';
import { Reveal } from './Reveal';

export const GallerySection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const activeItem: GalleryItem | null =
    activeIndex !== null ? GALLERY_ITEMS[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex]);

  return (
    <section
      id="gallery"
      className="py-20 md:py-28 border-b border-black/10 dark:border-white/10"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 pb-12 border-b border-black/10 dark:border-white/10">
          <div>
            <p className="font-mono text-[12px] text-[#737373] dark:text-[#8F8F8F] mb-3">
              05 · Visual Archive
            </p>
            <h2 className="font-serif text-[clamp(2.2rem,4vw,3.4rem)] leading-[1.06] font-medium tracking-[-0.02em] text-[#0A0A0A] dark:text-[#F5F5F5]">
              My Gallery
            </h2>
          </div>
          <p className="text-[15px] leading-[1.65] text-[#525252] dark:text-[#A3A3A3] max-w-md">
            A simple collection featuring my portrait and architectural reference photos for inspiration and study.
          </p>
        </Reveal>

        {/* Clean Uniform 3-Column Layout */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
          {GALLERY_ITEMS.map((item, idx) => (
            <Reveal key={item.id} delayMs={Math.min(idx * 45, 220)}>
              <figure className="group">
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className="relative block w-full aspect-[4/3] overflow-hidden bg-[#141414] border border-black/10 dark:border-white/10 text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-current cursor-pointer"
                  aria-label={`Open ${item.title} in fullscreen view`}
                >
                  <ArchitecturalImage
                    src={item.image}
                    alt={`${item.title} — ${item.caption}`}
                    titleFallback={item.title}
                    cropBorder={item.cropBorder}
                    objectPosition={item.objectPosition || 'object-center'}
                  />
                  <span className="absolute top-3 right-3 w-8 h-8 inline-flex items-center justify-center bg-[#FAFAFA]/92 text-[#0A0A0A] dark:bg-[#0A0A0A]/85 dark:text-[#F5F5F5] opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <Maximize2 className="w-3.5 h-3.5" strokeWidth={1.7} />
                  </span>
                </button>

                <figcaption className="pt-3.5 space-y-1">
                  <div className="flex items-center justify-between gap-3 text-[11.5px] text-[#737373] dark:text-[#8F8F8F]">
                    <span>{item.category}</span>
                    <span className="font-mono tabular-nums">{item.plate}</span>
                  </div>
                  <h3 className="font-serif text-[22px] leading-snug font-medium text-[#0A0A0A] dark:text-[#F5F5F5]">
                    {item.title}
                  </h3>
                  <p className="text-[13px] leading-[1.6] text-[#525252] dark:text-[#A3A3A3]">
                    {item.caption}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox Viewer */}
      {activeItem && activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-[#050505]/96 backdrop-blur-md flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-label={`Fullscreen view: ${activeItem.title}`}
        >
          <div className="flex items-center justify-between gap-4 px-5 sm:px-8 h-16 border-b border-white/10 text-[#F5F5F5]">
            <div className="flex items-center gap-3 text-[12px] text-white/70 truncate">
              <span className="font-mono tabular-nums">
                {String(activeIndex + 1).padStart(2, '0')} / {String(GALLERY_ITEMS.length).padStart(2, '0')}
              </span>
              <span aria-hidden="true">·</span>
              <span className="truncate">{activeItem.title}</span>
            </div>

            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close fullscreen gallery"
              className="inline-flex items-center gap-2 px-3.5 py-2 text-[12px] font-medium text-white/90 hover:bg-white/10 transition-colors cursor-pointer"
            >
              <span>Close</span>
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="relative flex-1 min-h-0 flex items-center justify-center p-4 sm:p-10">
            <button
              type="button"
              onClick={() =>
                setActiveIndex(
                  (activeIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
                )
              }
              aria-label="Previous image"
              className="hidden sm:inline-flex absolute left-6 z-10 w-11 h-11 items-center justify-center border border-white/20 text-white hover:bg-white hover:text-black transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>

            <div className="w-full max-w-4xl max-h-full aspect-[4/3] overflow-hidden bg-[#111111] border border-white/12">
              <img
                src={activeItem.image}
                alt={activeItem.title}
                referrerPolicy="no-referrer"
                className={`w-full h-full object-contain grayscale bg-[#0A0A0A] ${
                  activeItem.cropBorder ? 'scale-[1.06]' : ''
                }`}
              />
            </div>

            <button
              type="button"
              onClick={() => setActiveIndex((activeIndex + 1) % GALLERY_ITEMS.length)}
              aria-label="Next image"
              className="hidden sm:inline-flex absolute right-6 z-10 w-11 h-11 items-center justify-center border border-white/20 text-white hover:bg-white hover:text-black transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="px-5 sm:px-8 py-5 border-t border-white/10 text-[#F5F5F5] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[11.5px] text-white/60">
                {activeItem.category} · {activeItem.medium} · {activeItem.year}
              </p>
              <h3 className="font-serif text-2xl mt-1">{activeItem.title}</h3>
              <p className="text-[13.5px] text-white/75 mt-1 max-w-2xl">
                {activeItem.caption}
              </p>
            </div>

            <div className="flex sm:hidden items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setActiveIndex(
                    (activeIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
                  )
                }
                aria-label="Previous image"
                className="flex-1 py-2.5 border border-white/20 inline-flex items-center justify-center gap-2 text-xs"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Prev
              </button>
              <button
                type="button"
                onClick={() => setActiveIndex((activeIndex + 1) % GALLERY_ITEMS.length)}
                aria-label="Next image"
                className="flex-1 py-2.5 border border-white/20 inline-flex items-center justify-center gap-2 text-xs"
              >
                Next <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
