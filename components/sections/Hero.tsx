import Image from 'next/image';
import { HeroData } from '@/types/templates.types';

interface HeroProps {
  data: HeroData;
}

export function Hero({ data }: HeroProps) {
  return (
    <section
      id="hero"
      className="relative w-full min-h-[540px] sm:min-h-[600px] lg:min-h-[660px] flex items-center justify-center overflow-hidden pt-24 pb-16"
    >
      <Image
        src={data.image}
        alt={data.imageAlt}
        fill
        priority
        unoptimized
        className="object-cover object-center"
      />

      <div
        className="absolute inset-0 bg-gradient-to-b from-[#06060f]/55 via-[#06060f]/30 to-[var(--color-bg-main)]"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-[1280px] mx-auto px-4 lg:px-8 flex justify-center">
        <div className="w-full max-w-[760px] rounded-2xl bg-[#0b0b1a]/75 backdrop-blur-md border border-[var(--color-primary)]/40 px-6 py-10 sm:px-12 sm:py-12 text-center shadow-2xl">
          <div className="inline-flex items-center gap-3 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.28em] text-white/90">
            <span className="w-8 sm:w-10 h-[2px] bg-[var(--color-primary)]" />
            <span>{data.eyebrow}</span>
            <span className="w-8 sm:w-10 h-[2px] bg-[var(--color-primary)]" />
          </div>

          <h1 className="mt-4 text-3xl sm:text-5xl lg:text-[56px] font-bold italic leading-[1.12] tracking-tight">
            <span className="block text-[var(--color-heading)]">{data.headlineWhite}</span>
            <span className="block text-[var(--color-primary)] mt-1">{data.headlineAccent}</span>
          </h1>

          <p className="mt-4 text-sm sm:text-base text-[var(--color-text)] max-w-xl mx-auto leading-relaxed">
            {data.subtitle}
          </p>
        </div>
      </div>
    </section>
  );
}
