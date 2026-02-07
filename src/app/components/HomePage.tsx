import { Hero } from '@/app/components/Hero';
import { WhatWeSupply } from '@/app/components/WhatWeSupply';
import { Brands } from '@/app/components/Brands';
import { HowWeWork } from '@/app/components/HowWeWork';
import { WhyTechnixa } from '@/app/components/WhyTechnixa';
import { Contact } from '@/app/components/Contact';
import { SeoFooterText } from '@/app/components/SeoFooterText';
import { Footer } from '@/app/components/Footer';

export function HomePage() {
  return (
    <div className="size-full">
      <Hero />
      <WhatWeSupply />
      <Brands />
      <HowWeWork />
      <WhyTechnixa />
      <div id="contact-section">
        <Contact />
      </div>
      <SeoFooterText />
      <Footer />
    </div>
  );
}