import Image from 'next/image';
import Link from 'next/link';
import {
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhoneAlt,
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaLinkedinIn,
} from 'react-icons/fa';
import { FooterData, SocialLinkItem } from '@/types/templates.types';

interface FooterProps {
  data: FooterData;
}

function renderSocialIcon(platform: SocialLinkItem['platform']) {
  switch (platform) {
    case 'facebook':
      return <FaFacebookF className="w-5 h-5" />;
    case 'instagram':
      return <FaInstagram className="w-5 h-5" />;
    case 'youtube':
      return <FaYoutube className="w-5 h-5" />;
    case 'linkedin':
      return <FaLinkedinIn className="w-5 h-5" />;
  }
}

export function Footer({ data }: FooterProps) {
  return (
    <footer className="w-full bg-[var(--color-primary-deep)] border-t border-white/10 pt-14 pb-10 overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 pb-12 border-b border-white/25 items-stretch">
          <div className="md:col-span-5 flex flex-col justify-center space-y-5">
            <Link href="/#hero" className="inline-block w-fit">
              <Image
                src={data.logo}
                alt={data.logoAlt}
                width={320}
                height={96}
                unoptimized
                className="h-16 sm:h-20 w-auto object-contain"
              />
            </Link>
            <p className="font-[family-name:var(--font-display-site)] text-2xl sm:text-3xl lg:text-[34px] font-bold leading-[1.2] text-white">
              <span className="block">{data.taglineWhite}</span>
              <span className="block text-[var(--color-primary)] mt-1">{data.taglineAccent}</span>
            </p>
          </div>

          <div className="md:col-span-4 md:border-l md:border-white/25 md:pl-10 lg:pl-12 flex flex-col justify-between space-y-7">
            <div className="flex items-start gap-4">
              <FaMapMarkerAlt className="w-6 h-6 text-[var(--color-primary)] shrink-0 mt-1" />
              <div>
                <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                  {data.addressTitle}
                </h3>
                <p className="text-sm sm:text-base text-white/85 mt-1.5 leading-relaxed">
                  {data.address}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 sm:gap-4 pt-1">
              {data.socialLinks.map((social, idx) => (
                <a
                  key={`${social.platform}-${idx}`}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-11 h-11 sm:w-12 sm:h-12 rounded-full border border-white/50 hover:border-[var(--color-primary)] hover:bg-[var(--color-primary)] text-white flex items-center justify-center transition-colors"
                >
                  {renderSocialIcon(social.platform)}
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-3 md:border-l md:border-white/25 md:pl-10 lg:pl-12 flex flex-col justify-start space-y-6">
            <div className="flex items-start gap-4">
              <FaEnvelope className="w-6 h-6 text-[var(--color-primary)] shrink-0 mt-1" />
              <div>
                <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                  {data.emailTitle}
                </h3>
                <a
                  href={data.emailHref}
                  className="text-sm sm:text-base text-white/85 hover:text-white mt-1 inline-block transition-colors"
                >
                  {data.email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <FaPhoneAlt className="w-6 h-6 text-[var(--color-primary)] shrink-0 mt-1" />
              <div>
                <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                  {data.phoneTitle}
                </h3>
                <a
                  href={data.phoneHref}
                  className="text-sm sm:text-base text-white/85 hover:text-white mt-1 inline-block transition-colors"
                >
                  {data.phone}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-7 text-center text-sm text-white/80">
          <span>{data.copyrightPrefix} </span>
          <span className="text-[var(--color-primary)] font-semibold">{data.copyrightBrand}</span>
          <span> {data.copyrightSuffix} | Powered By </span>
          <a
            href={data.poweredByUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--color-primary)] hover:underline font-medium"
          >
            {data.poweredByLabel}
          </a>
        </div>
      </div>
    </footer>
  );
}
