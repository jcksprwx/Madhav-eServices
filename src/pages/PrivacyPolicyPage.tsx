import React from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { PageTransition } from '../components/PageTransition';
import { BUSINESS_CONFIG } from '../config/business';
import { useSEO } from '../hooks/useSEO';

export const PrivacyPolicyPage: React.FC = () => {
  useSEO({
    title: 'Privacy Policy',
    description: `Privacy Policy for ${BUSINESS_CONFIG.name}, Barpeta Road, Assam. Learn how we protect visitor privacy and handle enquiries.`,
    path: '/privacy-policy',
  });

  return (
    <PageTransition>
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Privacy Policy' }]} />
          <h1 className="font-display text-3xl font-extrabold text-navy-950 sm:text-4xl dark:text-white">
            Privacy Policy
          </h1>
          <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
            Last updated: December 2026
          </p>

          <div className="card-surface mt-8 space-y-6 rounded-2xl p-6 text-sm leading-relaxed text-slate-700 sm:p-8 dark:text-slate-300">
            <section>
              <h2 className="font-display text-lg font-bold text-navy-950 dark:text-white">
                1. Website Information & Static Architecture
              </h2>
              <p className="mt-2">
                This website for <strong>{BUSINESS_CONFIG.name}</strong> ({BUSINESS_CONFIG.location.shortAddress})
                is an informational static website. We do not maintain an online database of
                customer identity documents, passwords, or application records on this site.
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-navy-950 dark:text-white">
                2. No Collection of Sensitive Personal Identifiers Online
              </h2>
              <p className="mt-2">
                Visitors must never submit Aadhaar numbers, PAN numbers, bank account credentials,
                passwords, OTPs, or scanned identity documents through our website contact form. The
                enquiry form only prepares a basic message for you to send via WhatsApp if you
                choose to contact us.
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-navy-950 dark:text-white">
                3. In-Centre Document Handling
              </h2>
              <p className="mt-2">
                When you visit our physical centre for printing, scanning, or online application
                assistance, documents are used strictly to complete your requested task in your
                presence and are not retained unnecessarily after completion.
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-navy-950 dark:text-white">
                4. Third-Party Links & Maps
              </h2>
              <p className="mt-2">
                Our site contains links to WhatsApp and Google Maps for your convenience. When you
                interact with those services, their respective privacy policies apply.
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-navy-950 dark:text-white">
                5. Local Browser Preferences
              </h2>
              <p className="mt-2">
                We store only your light/dark theme preference in your browser&apos;s local storage
                so the site remembers your display choice.
              </p>
            </section>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};
