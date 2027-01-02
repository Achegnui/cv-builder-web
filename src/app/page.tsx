import React from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { HeroSection } from '@/components/landing/HeroSection';
import { AppScreensSection } from '@/components/landing/AppScreensSection';
import { FormatSwitcherSection } from '@/components/landing/FormatSwitcherSection';
import { HowItWorksSection } from '@/components/landing/HowItWorksSection';
import { FeaturesSection } from '@/components/landing/FeaturesSection';
import { PricingSection } from '@/components/landing/PricingSection';
import { FaqSection } from '@/components/landing/FaqSection';
import { AndroidSection } from '@/components/landing/AndroidSection';
import { ContactSection } from '@/components/landing/ContactSection';

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 overflow-x-clip">
        <HeroSection />
        <AppScreensSection />
        <FormatSwitcherSection />
        <HowItWorksSection />
        <FeaturesSection />
        <PricingSection />
        <FaqSection />
        <AndroidSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
