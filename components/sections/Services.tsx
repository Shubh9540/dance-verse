import Image from 'next/image';
import { ServicesData } from '@/types/templates.types';

interface ServicesProps {
  data: ServicesData;
}

export function Services({ data }: ServicesProps) {
  return (
    <section id="services" className="w-full py-8 lg:py-14 bg-[var(--color-bg-main)] overflow-hidden">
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
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {data.items.map((item, idx) => (
            <article
              key={`${item.title}-${idx}`}
              className="group relative rounded-2xl overflow-hidden border border-[var(--color-primary)]/45 hover:border-[var(--color-primary)] aspect-[3/4] flex flex-col justify-end p-5 bg-[var(--color-card)] shadow-xl transition-all duration-300"
            >
              <Image
                src={item.image}
                alt={item.alt}
                fill
                unoptimized
                className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#06060f] via-[#06060f]/65 to-transparent"
                aria-hidden="true"
              />

              <div className="relative z-10">
                <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">
                  {item.title}
                </h3>
                <div className="w-8 h-[3px] bg-[var(--color-primary)] rounded-full my-2.5" />
                <p className="text-xs sm:text-sm text-[var(--color-text)] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
