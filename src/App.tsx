/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useEffect, useState} from 'react';
import {Navbar} from './components/Navbar';
import {HeroSection} from './components/HeroSection';
import {AboutSection} from './components/AboutSection';
import {ServicesSection} from './components/ServicesSection';
import {GallerySection} from './components/GallerySection';
import {WhyChooseSection} from './components/WhyChooseSection';
import {ReviewsSection} from './components/ReviewsSection';
import {BookingSection} from './components/BookingSection';
import {ContactFooter} from './components/ContactFooter';
import {BookingModal} from './components/BookingModal';
import {FloatingWhatsApp} from './components/FloatingWhatsApp';
import {SERVICE_CATEGORIES} from './data/salonData';

export default function App() {
  const [selectedService, setSelectedService] = useState<string>(
    SERVICE_CATEGORIES[0].title
  );
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [quotaExceeded, setQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleQuotaExceeded = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () =>
      window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({behavior: 'smooth'});
    }
  };

  const openBookingModal = (serviceTitle?: string) => {
    if (serviceTitle) {
      setSelectedService(serviceTitle);
    }
    setIsBookingModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F8F5F0] text-[#30251F] flex flex-col overflow-x-hidden">
      {quotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Navbar onBookClick={() => openBookingModal()} />

      <main className="flex-1">
        <HeroSection
          onBookClick={() => openBookingModal()}
          onExploreClick={() => scrollToSection('services')}
        />
        <AboutSection />
        <ServicesSection
          onSelectService={(title) => setSelectedService(title)}
        />
        <GallerySection />
        <WhyChooseSection />
        <ReviewsSection />
        <BookingSection preselectedService={selectedService} />
      </main>

      <ContactFooter quotaExceeded={quotaExceeded} />

      <BookingModal
        isOpen={isBookingModalOpen}
        preselectedService={selectedService}
        onClose={() => setIsBookingModalOpen(false)}
      />

      <FloatingWhatsApp />
    </div>
  );
}
