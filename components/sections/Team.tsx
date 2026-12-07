import Image from 'next/image';
import { TeamData } from '@/types/templates.types';

interface TeamProps {
  data: TeamData;
}

export function Team({ data }: TeamProps) {
  return (
    <section id="team" className="w-full py-8 lg:py-14 bg-[var(--color-bg-main)] overflow-hidden">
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {data.members.map((member, idx) => (
            <article
              key={`${member.name}-${idx}`}
              className="group rounded-2xl border border-[var(--color-primary)]/50 hover:border-[var(--color-primary)] bg-[var(--color-card)] p-3 flex flex-col items-center text-center shadow-xl transition-all duration-300"
            >
              <div className="relative w-full aspect-[3/4] rounded-xl overflow-hidden bg-[#08122b]">
                <Image
                  src={member.image}
                  alt={member.alt}
                  fill
                  unoptimized
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <h3 className="mt-4 text-lg font-bold text-white leading-snug">{member.name}</h3>
              <p className="text-xs sm:text-sm text-[var(--color-text-muted)] mt-0.5">
                {member.role}
              </p>
              <div className="w-10 h-[3px] bg-[var(--color-primary)] rounded-full mt-3 mb-1" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

