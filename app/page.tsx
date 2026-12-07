import type { ReactNode } from 'react';
import rawData from '@/data/templates.json';
import { DanceVerseTemplateData } from '@/types/templates.types';
import { Hero } from '@/components/sections/Hero';
import { AboutUs } from '@/components/sections/AboutUs';
import { Services } from '@/components/sections/Services';
import { WhyChooseUs } from '@/components/sections/WhyChooseUs';
import { Counter } from '@/components/sections/Counter';
import { Team } from '@/components/sections/Team';
import { VideoShowcase } from '@/components/sections/VideoShowcase';
import { Gallery } from '@/components/sections/Gallery';
import { Faq } from '@/components/sections/Faq';
import { Contact } from '@/components/sections/Contact';

export default function Home() {
  const data = rawData as DanceVerseTemplateData;
  const sections = data.categories.DanceVerse.sections;
  const order = data.pages.home.components;

  const sectionMap: Record<string, ReactNode> = {
    Hero: <Hero data={sections.Hero.variants.DanceVerseHero2} />,
    AboutUs: <AboutUs data={sections.AboutUs.variants.DanceVerseAboutUs2} />,
    Services: <Services data={sections.Services.variants.DanceVerseServices2} />,
    WhyChooseUs: <WhyChooseUs data={sections.WhyChooseUs.variants.DanceVerseWhyChooseUs2} />,
    Counter: <Counter data={sections.Counter.variants.DanceVerseCounter2} />,
    Team: <Team data={sections.Team.variants.DanceVerseTeam2} />,
    VideoShowcase: (
      <VideoShowcase data={sections.VideoShowcase.variants.DanceVerseVideoShowcase2} />
    ),
    Gallery: <Gallery data={sections.Gallery.variants.DanceVerseGallery2} />,
    Faq: <Faq data={sections.Faq.variants.DanceVerseFaq2} />,
    Contact: <Contact data={sections.Contact.variants.DanceVerseContact2} />,
  };

  return (
    <main className="flex min-h-screen w-full min-w-0 flex-col overflow-x-clip bg-[var(--color-bg-main)]">
      {order.map((item, idx) => (
        <div key={`${item.key}-${idx}`}>{sectionMap[item.key]}</div>
      ))}
    </main>
  );
}
