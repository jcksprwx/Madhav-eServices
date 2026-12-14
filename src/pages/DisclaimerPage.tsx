import React from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { PageTransition } from '../components/PageTransition';
import { BUSINESS_CONFIG } from '../config/business';
import { useSEO } from '../hooks/useSEO';

export const DisclaimerPage: React.FC = () => {
  useSEO({
    title: 'Disclaimer',
    description: `Official disclaimer for ${BUSINESS_CONFIG.name} in Barpeta Road, Assam. Independent local digital service assistance notice.`,
    path: '/disclaimer',
  });

  return (
    <PageTransition>
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Disclaimer' }]} />
          <h1 className="font-display text-3xl font-extrabold text-navy-950 sm:text-4xl dark:text-white">
            Disclaimer
          </h1>

          <div className="card-surface mt-8 space-y-6 rounded-2xl p-6 text-sm leading-relaxed text-slate-700 sm:p-8 dark:text-slate-300">
            <section>
              <h2 className="font-display text-lg font-bold text-navy-950 dark:text-white">
                Not an Official Government Portal
              </h2>
              <p className="mt-2">
                <strong>{BUSINESS_CONFIG.name}</strong> is an independent local digital service
                centre located in {BUSINESS_CONFIG.location.shortAddress}. This website is{' '}
                <strong>not</strong> an official government website or government department portal.
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-navy-950 dark:text-white">
                Application Assistance Only
              </h2>
              <p className="mt-2">
                We assist citizens with online form filling, document preparation, scanning, and
                submitting eligible requests. Final verification, certificate issuance, licence
                approval, policy issuance, and processing times depend solely on the respective
                authorized department or institution.
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-navy-950 dark:text-white">
                No Credential Collection
              </h2>
              <p className="mt-2">
                We never ask visitors to share government portal passwords, banking PINs, or OTPs
                through this website. Any OTP required during an in-person application is entered
                with the applicant&apos;s direct participation.
              </p>
            </section>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};
