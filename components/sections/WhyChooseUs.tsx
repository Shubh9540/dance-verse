import Image from 'next/image';
import { FaCheckCircle, FaUsers, FaTrophy } from 'react-icons/fa';
import { FiStar, FiShield } from 'react-icons/fi';
import { WhyChooseFeature, WhyChooseUsData } from '@/types/templates.types';

interface WhyChooseUsProps {
  data: WhyChooseUsData;
}

function renderFeatureIcon(icon: WhyChooseFeature['icon']) {
  switch (icon) {
    case 'instructors':
      return <FaUsers className="w-6 h-6 sm:w-7 sm:h-7" />;
    case 'styles':
      return <FiStar className="w-6 h-6 sm:w-7 sm:h-7 stroke-[2.2]" />;
    case 'batches':
      return <FaTrophy className="w-6 h-6 sm:w-7 sm:h-7" />;
    case 'supportive':
      return <FiShield className="w-6 h-6 sm:w-7 sm:h-7 stroke-[2.2]" />;
  }
}

export function WhyChooseUs({ data }: WhyChooseUsProps) {
  const taglineParts = data.tagline
    .split('•')
    .map((part) => part.trim())
    .filter(Boolean);

  return (
    <section
      id="why-choose"
      className="w-full py-8 lg:py-14 bg-[var(--color-bg-main)] overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          <div className="lg:col-span-4 space-y-6">
            <div>
              <div className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-white/90">
                <span className="w-8 sm:w-10 h-[2px] bg-[var(--color-primary)]" />
                <span>{data.eyebrow}</span>
                <span className="w-8 sm:w-10 h-[2px] bg-[var(--color-primary)]" />
              </div>

              <h2 className="mt-3 text-4xl sm:text-5xl lg:text-[50px] font-bold leading-[1.02] tracking-tight text-[var(--color-heading)]">
                <span className="block">{data.titleWhite}</span>
                <span className="block text-[var(--color-primary)] lg:text-[54px] mt-0.5">
                  {data.titleAccent}
                </span>
              </h2>

              <p className="mt-3.5 flex flex-wrap items-center gap-x-2.5 text-sm sm:text-base font-bold tracking-[0.16em] text-white">
                {taglineParts.map((part, idx) => (
                  <span key={`${part}-${idx}`} className="inline-flex items-center gap-2.5">
                    {idx > 0 && (
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-[var(--color-primary)]"
                        aria-hidden="true"
                      />
                    )}
                    <span>{part}</span>
                  </span>
                ))}
              </p>
            </div>

            <ul className="space-y-3.5 pt-2">
              {data.bullets.map((bullet, idx) => (
                <li
                  key={`${bullet}-${idx}`}
                  className="flex items-center gap-3.5 text-sm sm:text-base text-white/90"
                >
                  <FaCheckCircle className="w-5 h-5 text-[var(--color-primary)] shrink-0" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4 flex justify-center">
            <div className="relative w-full max-w-[420px] aspect-[3/4]">
              <Image
                src={data.centerImage}
                alt={data.centerImageAlt}
                fill
                unoptimized
                className="object-cover object-center"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--color-bg-main)] via-transparent to-[var(--color-bg-main)]"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[var(--color-bg-main)] via-transparent to-[var(--color-bg-main)]"
                aria-hidden="true"
              />
            </div>
          </div>

          <div className="lg:col-span-4 space-y-4">
            {data.features.map((feature, idx) => (
              <div
                key={`${feature.title}-${idx}`}
                className="rounded-l-full rounded-r-2xl border border-white/25 bg-[#0e0c20]/85 hover:border-[var(--color-primary)]/70 p-2.5 pr-5 flex items-center gap-4 transition-colors shadow-lg"
              >
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br from-[#ff2a85] to-[#b80d57] text-white flex items-center justify-center shrink-0 ring-1 ring-white/45 ring-offset-4 ring-offset-[#120e24] shadow-lg shadow-pink-600/35">
                  {renderFeatureIcon(feature.icon)}
                </div>
                <div className="py-1">
                  <h3 className="font-[family-name:var(--font-display-site)] text-lg sm:text-xl font-bold text-white leading-snug">
                    {feature.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/80 mt-0.5 leading-snug">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
