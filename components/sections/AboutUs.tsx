import Image from 'next/image';
import { AboutUsData } from '@/types/templates.types';

interface AboutUsProps {
  data: AboutUsData;
}

export function AboutUs({ data }: AboutUsProps) {
  const parts = data.paragraph1.split(data.highlightBrand);
  const trackItems = [...data.showcaseImages, ...data.showcaseImages];

  return (
    <section id="about" className="w-full py-8 lg:py-14 bg-[var(--color-bg-main)] overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8 mb-12 lg:mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-white/85">
              <span>{data.eyebrow}</span>
              <span className="w-10 h-[2px] bg-[var(--color-primary)]" />
            </div>

            <h2 className="mt-3 text-3xl sm:text-4xl lg:text-[44px] font-bold leading-[1.15] text-[var(--color-heading)]">
              {data.titleWhite}{' '}
              <span className="text-[var(--color-primary)]">{data.titleAccent}</span>
            </h2>
          </div>

          <div className="lg:col-span-7 lg:border-l lg:border-white/25 lg:pl-10 space-y-4 text-sm sm:text-base text-[var(--color-text)] leading-relaxed">
            <p>
              {parts.length > 1 ? (
                <>
                  {parts[0]}
                  <span className="text-[var(--color-primary)] font-semibold">
                    {data.highlightBrand}
                  </span>
                  {parts.slice(1).join(data.highlightBrand)}
                </>
              ) : (
                data.paragraph1
              )}
            </p>
            <p>{data.paragraph2}</p>
          </div>
        </div>
      </div>

      <div className="w-full overflow-hidden">
        <div className="animate-about-marquee items-center">
          {trackItems.map((item, idx) => {
            const isTall = idx % data.showcaseImages.length === 2;
            return (
              <div
                key={`${item.styleLabel}-${idx}`}
                className="shrink-0 px-2 sm:px-3"
              >
                <div
                  className={`relative overflow-hidden rounded-sm border border-white/40 bg-[var(--color-card)] shadow-xl ${
                    isTall
                      ? 'w-[240px] sm:w-[300px] lg:w-[340px] aspect-[5/6]'
                      : 'w-[260px] sm:w-[320px] lg:w-[380px] aspect-[4/3]'
                  }`}
                >
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    unoptimized
                    className="object-cover object-center"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
