import React from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { PageTransition } from '../components/PageTransition';
import { BUSINESS_CONFIG } from '../config/business';
import { useSEO } from '../hooks/useSEO';
import { ContactSection } from '../sections/ContactSection';

export const ContactPage: React.FC = () => {
  useSEO({
    title: 'Contact Us',
    description: `Contact ${BUSINESS_CONFIG.name} in Barpeta Road, Assam (781315) for digital services, WhatsApp enquiries, centre address, and business hours.`,
    path: '/contact',
  });

  return (
    <PageTransition>
      <section className="fintech-gradient py-14 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="[&_nav]:mb-4 [&_ol]:text-blue-200 [&_span[aria-current]]:text-white [&_a:hover]:text-white">
            <Breadcrumbs items={[{ label: 'Contact Us' }]} />
          </div>
          <h1 className="font-display text-3xl font-extrabold sm:text-4xl lg:text-5xl">
            Contact {BUSINESS_CONFIG.name}
          </h1>
          <p className="mt-4 max-w-2xl text-base text-blue-100 sm:text-lg">
            Reach out for document checklists, service availability, or directions to our centre in{' '}
            {BUSINESS_CONFIG.location.shortAddress}.
          </p>
        </div>
      </section>

      <ContactSection showHeading={false} />
    </PageTransition>
  );
};
