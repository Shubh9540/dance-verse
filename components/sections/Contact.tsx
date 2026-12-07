'use client';

import { useState, FormEvent } from 'react';
import Image from 'next/image';
import { FiUser, FiPhone, FiMail, FiFileText, FiEdit2 } from 'react-icons/fi';
import { FaPaperPlane } from 'react-icons/fa';
import { ContactData } from '@/types/templates.types';

interface ContactProps {
  data: ContactData;
}

export function Contact({ data }: ContactProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus('error');
      return;
    }
    setStatus('success');
    setName('');
    setPhone('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  return (
    <section
      id="contact"
      className="w-full py-8 lg:py-14 bg-[var(--color-bg-main)] overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-0 items-center">
          <div className="lg:col-span-7 relative z-10">
            <div className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-white/85">
              <span className="w-8 sm:w-10 h-[2px] bg-[var(--color-primary)]" />
              <span>{data.eyebrow}</span>
              <span className="w-8 sm:w-10 h-[2px] bg-[var(--color-primary)]" />
            </div>

            <h2 className="mt-3 text-3xl sm:text-4xl lg:text-[46px] font-bold leading-[1.12] text-[var(--color-heading)]">
              {data.titleWhite}{' '}
              <span className="text-[var(--color-primary)]">{data.titleAccent}</span>
              <span className="block mt-1">{data.titleEnd}</span>
            </h2>

            <div className="relative mt-7 pl-3.5 sm:pl-4 pt-3.5 sm:pt-4">
              <div
                className="absolute left-0 top-10 bottom-8 w-3.5 sm:w-4 bg-[var(--color-primary)]"
                aria-hidden="true"
              />
              <div
                className="absolute top-0 right-12 lg:right-24 w-28 sm:w-36 h-3.5 sm:h-4 bg-[var(--color-primary)]"
                aria-hidden="true"
              />
              <div className="relative w-full aspect-[4/3] overflow-hidden bg-[var(--color-card)] shadow-2xl">
                <Image
                  src={data.image}
                  alt={data.imageAlt}
                  fill
                  unoptimized
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 lg:-ml-20 relative z-20">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl bg-white p-6 sm:p-8 shadow-2xl space-y-3.5 text-slate-800"
            >
              <div className="flex items-stretch gap-2.5">
                <div className="w-12 rounded-lg bg-[#fde8f0] text-slate-800 flex items-center justify-center shrink-0">
                  <FiUser className="w-5 h-5" />
                </div>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={data.namePlaceholder}
                  required
                  className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm text-slate-800 placeholder:text-slate-500 focus:outline-none focus:border-[var(--color-primary)]"
                />
              </div>

              <div className="flex items-stretch gap-2.5">
                <div className="w-12 rounded-lg bg-[#fde8f0] text-slate-800 flex items-center justify-center shrink-0">
                  <FiPhone className="w-5 h-5" />
                </div>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={data.phonePlaceholder}
                  className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm text-slate-800 placeholder:text-slate-500 focus:outline-none focus:border-[var(--color-primary)]"
                />
              </div>

              <div className="flex items-stretch gap-2.5">
                <div className="w-12 rounded-lg bg-[#fde8f0] text-[var(--color-primary)] flex items-center justify-center shrink-0">
                  <FiMail className="w-5 h-5" />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={data.emailPlaceholder}
                  required
                  className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm text-slate-800 placeholder:text-slate-500 focus:outline-none focus:border-[var(--color-primary)]"
                />
              </div>

              <div className="flex items-stretch gap-2.5">
                <div className="w-12 rounded-lg bg-[#fde8f0] text-slate-800 flex items-center justify-center shrink-0">
                  <FiFileText className="w-5 h-5" />
                </div>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder={data.subjectPlaceholder}
                  className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm text-slate-800 placeholder:text-slate-500 focus:outline-none focus:border-[var(--color-primary)]"
                />
              </div>

              <div className="flex items-stretch gap-2.5">
                <div className="w-12 rounded-lg bg-[#fde8f0] text-slate-800 flex items-start justify-center pt-3.5 shrink-0">
                  <FiEdit2 className="w-5 h-5" />
                </div>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={data.messagePlaceholder}
                  required
                  className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm text-slate-800 placeholder:text-slate-500 focus:outline-none focus:border-[var(--color-primary)] resize-y"
                />
              </div>

              {status === 'error' && (
                <p className="text-xs sm:text-sm font-medium text-rose-600">{data.errorMessage}</p>
              )}
              {status === 'success' && (
                <p className="text-xs sm:text-sm font-medium text-emerald-600">
                  {data.successMessage}
                </p>
              )}

              <div className="pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2.5 rounded-lg bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-pink-600/30 transition-all cursor-pointer"
                >
                  <FaPaperPlane className="w-4 h-4" />
                  <span>{data.submitLabel}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
