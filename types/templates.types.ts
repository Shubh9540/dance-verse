export interface NavLink {
  label: string;
  href: string;
}

export interface HeaderData {
  logo: string;
  logoAlt: string;
  navLinks: NavLink[];
  ctaLabel: string;
  ctaHref: string;
}

export interface HeroData {
  eyebrow: string;
  headlineWhite: string;
  headlineAccent: string;
  subtitle: string;
  image: string;
  imageAlt: string;
}

export interface AboutShowcaseItem {
  image: string;
  alt: string;
  styleLabel: string;
}

export interface AboutUsData {
  eyebrow: string;
  titleWhite: string;
  titleAccent: string;
  highlightBrand: string;
  paragraph1: string;
  paragraph2: string;
  showcaseImages: AboutShowcaseItem[];
}

export interface ServiceItem {
  title: string;
  description: string;
  image: string;
  alt: string;
}

export interface ServicesData {
  eyebrow: string;
  titleWhite: string;
  titleAccent: string;
  items: ServiceItem[];
}

export interface WhyChooseFeature {
  icon: 'instructors' | 'styles' | 'batches' | 'supportive';
  title: string;
  description: string;
}

export interface WhyChooseUsData {
  eyebrow: string;
  titleWhite: string;
  titleAccent: string;
  tagline: string;
  bullets: string[];
  centerImage: string;
  centerImageAlt: string;
  features: WhyChooseFeature[];
}

export interface CounterStat {
  icon: 'students' | 'instructors' | 'years' | 'awards';
  value: string;
  label: string;
}

export interface CounterData {
  stats: CounterStat[];
}

export interface TeamMember {
  name: string;
  role: string;
  image: string;
  alt: string;
}

export interface TeamData {
  eyebrow: string;
  titleWhite: string;
  titleAccent: string;
  subtitle: string;
  members: TeamMember[];
}

export interface VideoShowcaseData {
  posterImage: string;
  posterAlt: string;
  videoUrl: string;
  modalTitle: string;
  playLabel: string;
}

export interface GalleryItem {
  image: string;
  alt: string;
  caption: string;
}

export interface GalleryData {
  eyebrow: string;
  titleWhite: string;
  titleAccent: string;
  subtitle: string;
  items: GalleryItem[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqData {
  eyebrow: string;
  titleWhite: string;
  titleAccent: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  items: FaqItem[];
}

export interface ContactData {
  eyebrow: string;
  titleWhite: string;
  titleAccent: string;
  titleEnd: string;
  image: string;
  imageAlt: string;
  namePlaceholder: string;
  phonePlaceholder: string;
  emailPlaceholder: string;
  subjectPlaceholder: string;
  messagePlaceholder: string;
  submitLabel: string;
  successMessage: string;
  errorMessage: string;
}

export interface SocialLinkItem {
  platform: 'facebook' | 'instagram' | 'youtube' | 'linkedin';
  label: string;
  href: string;
}

export interface FooterData {
  logo: string;
  logoAlt: string;
  taglineWhite: string;
  taglineAccent: string;
  addressTitle: string;
  address: string;
  emailTitle: string;
  email: string;
  emailHref: string;
  phoneTitle: string;
  phone: string;
  phoneHref: string;
  socialLinks: SocialLinkItem[];
  copyrightPrefix: string;
  copyrightBrand: string;
  copyrightSuffix: string;
  poweredByLabel: string;
  poweredByUrl: string;
}

export interface ThemeConfig {
  fontFamily: string;
  displayFontFamily: string;
}

export interface DanceVerseSections {
  Header: {
    variants: {
      DanceVerseHeader2: HeaderData;
    };
  };
  Hero: {
    variants: {
      DanceVerseHero2: HeroData;
    };
  };
  AboutUs: {
    variants: {
      DanceVerseAboutUs2: AboutUsData;
    };
  };
  Services: {
    variants: {
      DanceVerseServices2: ServicesData;
    };
  };
  WhyChooseUs: {
    variants: {
      DanceVerseWhyChooseUs2: WhyChooseUsData;
    };
  };
  Counter: {
    variants: {
      DanceVerseCounter2: CounterData;
    };
  };
  Team: {
    variants: {
      DanceVerseTeam2: TeamData;
    };
  };
  VideoShowcase: {
    variants: {
      DanceVerseVideoShowcase2: VideoShowcaseData;
    };
  };
  Gallery: {
    variants: {
      DanceVerseGallery2: GalleryData;
    };
  };
  Faq: {
    variants: {
      DanceVerseFaq2: FaqData;
    };
  };
  Contact: {
    variants: {
      DanceVerseContact2: ContactData;
    };
  };
}

export interface PageComponentRef {
  key: keyof DanceVerseSections;
  component: string;
}

export interface DanceVerseTemplateData {
  common: {
    theme: ThemeConfig;
    Footer: FooterData;
  };
  categories: {
    DanceVerse: {
      sections: DanceVerseSections;
    };
  };
  pages: {
    home: {
      components: PageComponentRef[];
    };
  };
}
