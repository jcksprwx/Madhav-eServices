import React from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { PageTransition } from '../components/PageTransition';
import { BUSINESS_CONFIG } from '../config/business';
import { useSEO } from '../hooks/useSEO';

export const TermsPage: React.FC = () => {
  useSEO({
    title: 'Terms and Conditions',
    description: `Terms and Conditions for using the ${BUSINESS_CONFIG.name} website and local digital assistance services.`,
    path: '/terms-and-conditions',
  });

  return (
    <PageTransition>
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Terms and Conditions' }]} />
          <h1 className="font-display text-3xl font-extrabold text-navy-950 sm:text-4xl dark:text-white">
            Terms and Conditions
          </h1>
          <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
            Last updated: December 2026
          </p>

          <div className="card-surface mt-8 space-y-6 rounded-2xl p-6 text-sm leading-relaxed text-slate-700 sm:p-8 dark:text-slate-300">
            <section>
              <h2 className="font-display text-lg font-bold text-navy-950 dark:text-white">
                1. Scope of Assistance
              </h2>
              <p className="mt-2">
                {BUSINESS_CONFIG.name} provides local digital service assistance, online form-filling
                support, document scanning, printing, and related facilitation in{' '}
                {BUSINESS_CONFIG.location.shortAddress}.
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-navy-950 dark:text-white">
                2. Accuracy of Information Provided by Applicants
              </h2>
              <p className="mt-2">
                Applicants are responsible for providing accurate, genuine details and verifying
                entered information on screen before final submission of any online application.
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-navy-950 dark:text-white">
                3. Processing & Approval Timelines
              </h2>
              <p className="mt-2">
                All government, state, transport, and insurance applications are processed by their
                respective departments, authorities, or providers. {BUSINESS_CONFIG.name} does not
                guarantee approval or control external processing timelines.
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-navy-950 dark:text-white">
                4. Service Availability
              </h2>
              <p className="mt-2">
                Availability of specific online services may change based on external portal uptime
                and applicable guidelines. Please contact our centre to confirm availability before
                visiting.
              </p>
            </section>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};
