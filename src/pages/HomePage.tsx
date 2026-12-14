import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { PageTransition } from '../components/PageTransition';
import { useSEO } from '../hooks/useSEO';
import { HeroSection } from '../sections/HeroSection';
import { TrustSection } from '../sections/TrustSection';
import { ServicesPreviewSection } from '../sections/ServicesPreviewSection';
import { AboutSection } from '../sections/AboutSection';
import { HowItWorksSection } from '../sections/HowItWorksSection';
import { ContactSection } from '../sections/ContactSection';

export const HomePage: React.FC = () => {
  const location = useLocation();

  useSEO({
    path: '/',
  });

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth' });
        }, 80);
      }
    }
  }, [location.hash]);

  return (
    <PageTransition>
      <HeroSection />
      <TrustSection />
      <ServicesPreviewSection />
      <HowItWorksSection />
      <AboutSection compact />
      <ContactSection />
    </PageTransition>
  );
};
