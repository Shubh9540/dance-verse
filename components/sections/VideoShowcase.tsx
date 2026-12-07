'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { FaPlay } from 'react-icons/fa';
import { FiX } from 'react-icons/fi';
import { VideoShowcaseData } from '@/types/templates.types';

interface VideoShowcaseProps {
  data: VideoShowcaseData;
}

export function VideoShowcase({ data }: VideoShowcaseProps) {
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    if (!modalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalOpen]);

  return (
    <section
      id="showcase"
      className="w-full py-8 lg:py-14 bg-[var(--color-bg-main)] overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          aria-label={data.playLabel}
          className="group relative w-full aspect-[16/9] max-h-[540px] rounded-2xl overflow-hidden border-2 border-[var(--color-primary)]/75 hover:border-[var(--color-primary)] bg-[var(--color-card)] shadow-2xl cursor-pointer block transition-colors"
        >
          <Image
            src={data.posterImage}
            alt={data.posterAlt}
            fill
            unoptimized
            className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#06060f]/50 via-transparent to-[#06060f]/20"
            aria-hidden="true"
          />

          <span className="absolute inset-0 flex items-center justify-center">
            <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[var(--color-primary)] group-hover:bg-[var(--color-primary-hover)] text-white flex items-center justify-center shadow-2xl shadow-pink-600/50 ring-4 ring-white/85 transition-transform duration-300 group-hover:scale-110">
              <FaPlay className="w-6 h-6 sm:w-7 sm:h-7 ml-1" />
            </span>
          </span>
        </button>
      </div>

      {modalOpen && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/85 backdrop-blur-sm p-4"
          onClick={() => setModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={data.modalTitle}
        >
          <div
            className="relative w-full max-w-4xl rounded-2xl overflow-hidden border border-[var(--color-primary)]/60 bg-[var(--color-primary-deep)] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3 border-b border-white/10">
              <h3 className="text-sm sm:text-base font-semibold text-white">{data.modalTitle}</h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close video"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-[var(--color-primary)] text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <FiX className="w-5 h-5" />
              </button>
            </div>
            <div className="relative w-full aspect-video bg-black">
              <iframe
                src={data.videoUrl}
                title={data.modalTitle}
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 w-full h-full border-0"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

