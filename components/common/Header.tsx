'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FiArrowRight, FiMenu, FiX } from 'react-icons/fi';
import { HeaderData } from '@/types/templates.types';

interface HeaderProps {
  data: HeaderData;
}

export function Header({ data }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[var(--color-primary-deep)]/90 backdrop-blur-md border-b border-white/10 shadow-lg'
            : 'bg-gradient-to-b from-[#06060f]/80 to-transparent'
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-4 lg:px-8 h-24 lg:h-28 flex items-center justify-between gap-4">
          <Link href="/#hero" className="shrink-0 flex items-center" aria-label={data.logoAlt}>
            <Image
              src={data.logo}
              alt={data.logoAlt}
              width={280}
              height={84}
              priority
              unoptimized
              className="h-14 sm:h-16 lg:h-20 w-auto object-contain"
            />
          </Link>

          <div className="flex items-center gap-3 sm:gap-4">
            <Link
              href={data.ctaHref}
              className="hidden sm:inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-pink-600/30 transition-all"
            >
              <span>{data.ctaLabel}</span>
              <FiArrowRight className="w-4 h-4" />
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <FiMenu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-[60] flex justify-end">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setMenuOpen(false)}
            aria-hidden="true"
          />
          <nav
            aria-label="Primary navigation"
            className="relative z-10 w-full max-w-xs h-full bg-[var(--color-primary-deep)] border-l border-[var(--color-border)] p-6 flex flex-col justify-between shadow-2xl"
          >
            <div>
              <div className="flex items-center justify-end pb-4 border-b border-white/10">
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-[var(--color-primary)] text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <FiX className="w-5 h-5" />
                </button>
              </div>

              <ul className="mt-6 space-y-2">
                {data.navLinks.map((link, idx) => (
                  <li key={`${link.href}-${idx}`}>
                    <Link
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className="block rounded-lg px-4 py-3 text-base font-medium text-white/90 hover:text-white hover:bg-[var(--color-primary)]/15 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href={data.ctaHref}
              onClick={() => setMenuOpen(false)}
              className="sm:hidden w-full inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] px-6 py-3 text-sm font-semibold text-white shadow-lg transition-all"
            >
              <span>{data.ctaLabel}</span>
              <FiArrowRight className="w-4 h-4" />
            </Link>
          </nav>
        </div>
      )}
    </>
  );
}
