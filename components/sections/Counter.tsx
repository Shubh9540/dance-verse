'use client';

import { useEffect, useRef, useState } from 'react';
import { FiUsers, FiUserCheck, FiCalendar } from 'react-icons/fi';
import { LuTrophy } from 'react-icons/lu';
import { CounterData, CounterStat } from '@/types/templates.types';

interface CounterProps {
  data: CounterData;
}

function renderStatIcon(icon: CounterStat['icon']) {
  switch (icon) {
    case 'students':
      return <FiUsers className="w-11 h-11 sm:w-12 sm:h-12 stroke-[1.75]" />;
    case 'instructors':
      return <FiUserCheck className="w-11 h-11 sm:w-12 sm:h-12 stroke-[1.75]" />;
    case 'years':
      return <FiCalendar className="w-11 h-11 sm:w-12 sm:h-12 stroke-[1.75]" />;
    case 'awards':
      return <LuTrophy className="w-11 h-11 sm:w-12 sm:h-12 stroke-[1.75]" />;
  }
}

function parseStatValue(raw: string): { target: number; hasComma: boolean; suffix: string } {
  const match = raw.match(/^([\d,]+)(.*)$/);
  if (!match) return { target: 0, hasComma: false, suffix: raw };
  const numStr = match[1];
  return {
    target: parseInt(numStr.replace(/,/g, ''), 10) || 0,
    hasComma: numStr.includes(','),
    suffix: match[2] || '',
  };
}

function AnimatedStatValue({ raw, started }: { raw: string; started: boolean }) {
  const { target, hasComma, suffix } = parseStatValue(raw);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!started) return;
    let rafId = 0;
    const duration = 1400;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCurrent(Math.round(target * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [started, target]);

  const formatted = hasComma ? current.toLocaleString('en-US') : String(current);
  return (
    <>
      {started ? formatted : hasComma ? target.toLocaleString('en-US') : target}
      {suffix}
    </>
  );
}

export function Counter({ data }: CounterProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="stats"
      className="w-full py-6 lg:py-8 bg-[var(--color-bg-main)] overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <div className="rounded-2xl border border-[var(--color-primary)]/60 bg-gradient-to-r from-[#1a0d24]/85 via-[#140f28]/85 to-[#1a0d24]/85 px-6 py-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-white/25 shadow-xl">
          {data.stats.map((stat, idx) => (
            <div
              key={`${stat.label}-${idx}`}
              className="flex items-center justify-center gap-4 lg:px-6"
            >
              <div className="text-[var(--color-primary)] shrink-0">
                {renderStatIcon(stat.icon)}
              </div>
              <div>
                <div className="text-2xl sm:text-[26px] font-bold text-white leading-tight">
                  <AnimatedStatValue raw={stat.value} started={started} />
                </div>
                <div className="text-xs sm:text-sm text-white/85 mt-0.5">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
