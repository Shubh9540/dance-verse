'use client';

import { useState } from 'react';
import Image from 'next/image';
import { FiMinus, FiPlus } from 'react-icons/fi';
import { FaqData } from '@/types/templates.types';

interface FaqProps {
  data: FaqData;
}

export function Faq({ data }: FaqProps) {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section id="faq" className="w-full py-8 lg:py-14 bg-[var(--color-bg-main)] overflow-hidden">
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5">
            <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-[var(--color-card)] shadow-2xl border border-[var(--color-primary)]/30">
              <Image
                src={data.image}
                alt={data.imageAlt}
                fill
                unoptimized
                className="object-cover object-center"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-3">
            {data.items.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={`${item.question}-${idx}`}
                  className={`rounded-2xl border transition-colors overflow-hidden ${
                    isOpen
                      ? 'border-[var(--color-primary)] bg-[var(--color-card)] shadow-lg'
                      : 'border-[var(--color-primary)]/50 bg-[var(--color-card)]/60 hover:border-[var(--color-primary)]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className={`w-full px-5 py-3.5 flex items-center justify-between gap-4 text-left font-semibold text-sm sm:text-base transition-colors cursor-pointer ${
                      isOpen
                        ? 'bg-[var(--color-primary)] text-white'
                        : 'text-white hover:text-[var(--color-primary)]'
                    }`}
                  >
                    <span>{item.question}</span>
                    <span className="w-7 h-7 rounded-full bg-white text-[var(--color-primary-dark)] flex items-center justify-center shrink-0">
                      {isOpen ? (
                        <FiMinus className="w-4 h-4 stroke-[3]" />
                      ) : (
                        <FiPlus className="w-4 h-4 stroke-[3]" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-5 py-4 text-xs sm:text-sm text-[var(--color-text)] leading-relaxed">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
