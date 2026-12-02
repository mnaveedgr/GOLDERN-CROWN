/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import Navbar from './components/Navbar';
import HeroSlider from './components/HeroSlider';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import GallerySection from './components/GallerySection';
import ReviewsSection from './components/ReviewsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import { SERVICES } from './data/roofingData';

export default function App() {
  const [selectedServiceForQuote, setSelectedServiceForQuote] = useState<string>(
    SERVICES[0].title
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F8F7F4] text-[#14171C]">
        <Navbar />
        <main className="flex-1">
          <HeroSlider />
          <AboutSection />
          <ServicesSection
            onSelectServiceForQuote={(title) => setSelectedServiceForQuote(title)}
          />
          <GallerySection />
          <ReviewsSection />
          <ContactSection preselectedService={selectedServiceForQuote} />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
