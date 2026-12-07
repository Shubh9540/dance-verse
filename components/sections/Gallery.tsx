'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { FiChevronLeft, FiChevronRight, FiX } from 'react-icons/fi';
import { GalleryData, GalleryItem } from '@/types/templates.types';

interface GalleryProps {
  data: GalleryData;
}

interface GalleryCardProps {
  item: GalleryItem;
  index: number;
  onOpen: (index: number) => void;
}

function GalleryCard({ item, index, onOpen }: GalleryCardProps) {
  return (
    <button
      type="button"
      onClick={() => onOpen(index)}
      aria-label={`View ${item.caption}`}
      className="group relative w-full h-full rounded-2xl overflow-hidden border-2 border-[var(--color-primary)]/70 hover:border-[var(--color-primary)] bg-[var(--color-card)] cursor-pointer shadow-lg transition-all duration-300"
    >
      <Image
        src={item.image}
        alt={item.alt}
        fill
        unoptimized
        className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#06060f]/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3"
        aria-hidden="true"
      >
        <span className="text-xs sm:text-sm font-semibold text-white text-left">
          {item.caption}
        </span>
      </div>
    </button>
  );
}

export function Gallery({ data }: GalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const total = data.items.length;

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev - 1 + total) % total));
  }, [total]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % total));
  }, [total]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, handlePrev, handleNext]);

  const activeItem = activeIndex !== null ? data.items[activeIndex] : null;
  const items = data.items;

  return (
    <section
      id="gallery"
      className="w-full py-8 lg:py-14 bg-[var(--color-bg-main)] overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <div className="text-center mb-8 lg:mb-10">
          <div className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-white/85">
            <span className="w-8 sm:w-10 h-[2px] bg-[var(--color-primary)]" />
            <span>{data.eyebrow}</span>
            <span className="w-8 sm:w-10 h-[2px] bg-[var(--color-primary)]" />
          </div>

          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-[44px] font-bold leading-tight text-[var(--color-heading)]">
            {data.titleWhite}{' '}
            <span className="text-[var(--color-primary)]">{data.titleAccent}</span>
          </h2>

          <p className="mt-3 text-sm sm:text-base text-[var(--color-text-muted)] max-w-2xl mx-auto">
            {data.subtitle}
          </p>
        </div>

        {/* Mobile & Tablet Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 lg:hidden">
          {items.map((item, idx) => (
            <div key={`${item.caption}-${idx}`} className="aspect-[4/3]">
              <GalleryCard item={item} index={idx} onOpen={setActiveIndex} />
            </div>
          ))}
        </div>

        {/* Desktop Exact Mosaic Layout */}
        {items.length >= 10 ? (
          <div className="hidden lg:grid lg:grid-cols-12 gap-3.5">
            {/* Row 1 */}
            <div className="col-span-2 h-[225px]">
              <GalleryCard item={items[0]} index={0} onOpen={setActiveIndex} />
            </div>
            <div className="col-span-4 h-[225px]">
              <GalleryCard item={items[1]} index={1} onOpen={setActiveIndex} />
            </div>
            <div className="col-span-3 h-[225px]">
              <GalleryCard item={items[2]} index={2} onOpen={setActiveIndex} />
            </div>
            <div className="col-span-3 h-[225px]">
              <GalleryCard item={items[3]} index={3} onOpen={setActiveIndex} />
            </div>

            {/* Row 2 */}
            <div className="col-span-2 h-[285px]">
              <GalleryCard item={items[4]} index={4} onOpen={setActiveIndex} />
            </div>
            <div className="col-span-3 h-[285px]">
              <GalleryCard item={items[5]} index={5} onOpen={setActiveIndex} />
            </div>
            <div className="col-span-2 h-[285px]">
              <GalleryCard item={items[6]} index={6} onOpen={setActiveIndex} />
            </div>
            <div className="col-span-2 h-[285px] flex flex-col gap-3.5">
              <div className="flex-1 min-h-0">
                <GalleryCard item={items[7]} index={7} onOpen={setActiveIndex} />
              </div>
              <div className="flex-1 min-h-0">
                <GalleryCard item={items[8]} index={8} onOpen={setActiveIndex} />
              </div>
            </div>
            <div className="col-span-3 h-[285px]">
              <GalleryCard item={items[9]} index={9} onOpen={setActiveIndex} />
            </div>
          </div>
        ) : (
          <div className="hidden lg:grid lg:grid-cols-4 gap-4">
            {items.map((item, idx) => (
              <div key={`${item.caption}-${idx}`} className="aspect-[4/3]">
                <GalleryCard item={item} index={idx} onOpen={setActiveIndex} />
              </div>
            ))}
          </div>
        )}
      </div>

      {activeItem && activeIndex !== null && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
          onClick={() => setActiveIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.caption}
        >
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            aria-label="Close lightbox"
            className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/15 hover:bg-[var(--color-primary)] text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <FiX className="w-6 h-6" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handlePrev();
            }}
            aria-label="Previous image"
            className="absolute left-3 sm:left-6 z-20 w-11 h-11 rounded-full bg-white/15 hover:bg-[var(--color-primary)] text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <FiChevronLeft className="w-6 h-6" />
          </button>

          <div
            className="relative w-full max-w-4xl flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full h-[65vh] sm:h-[75vh] rounded-xl overflow-hidden border border-[var(--color-primary)]/60 bg-black">
              <Image
                src={activeItem.image}
                alt={activeItem.alt}
                fill
                unoptimized
                className="object-contain"
              />
            </div>
            <div className="mt-3 flex items-center justify-between w-full px-2 text-sm text-white/90">
              <span className="font-medium">{activeItem.caption}</span>
              <span className="text-white/60">
                {activeIndex + 1} / {total}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleNext();
            }}
            aria-label="Next image"
            className="absolute right-3 sm:right-6 z-20 w-11 h-11 rounded-full bg-white/15 hover:bg-[var(--color-primary)] text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <FiChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </section>
  );
}
