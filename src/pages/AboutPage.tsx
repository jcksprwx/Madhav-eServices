import React from 'react';
import { ShieldCheck, Users, Sparkles, Compass } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { PageTransition } from '../components/PageTransition';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { BUSINESS_CONFIG } from '../config/business';
import { useSEO } from '../hooks/useSEO';
import { AboutSection } from '../sections/AboutSection';

const PILLARS = [
  {
    icon: Users,
    title: 'Community-First Approach',
    description:
      'We serve residents, senior citizens, students, and families across Barpeta Road with clear, respectful explanations.',
  },
  {
    icon: Compass,
    title: 'Guided Process',
    description:
      'Before starting any online submission, we review what documents are typically required so you save time.',
  },
  {
    icon: ShieldCheck,
    title: 'Respect for Your Privacy',
    description:
      'We do not retain copies of your personal IDs or ask for confidential passwords or banking PINs.',
  },
  {
    icon: Sparkles,
    title: 'Wide Range of Everyday Solutions',
    description:
      'From PAN and Assam Sewa Setu assistance to insurance forms, vehicle services, and clean document printing.',
  },
];

export const AboutPage: React.FC = () => {
  useSEO({
    title: 'About Us',
    description: `Learn about ${BUSINESS_CONFIG.name} in Barpeta Road, Assam — our mission, commitment to customers, and local digital service assistance.`,
    path: '/about',
  });

  return (
    <PageTransition>
      <section className="fintech-gradient py-14 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="[&_nav]:mb-4 [&_ol]:text-blue-200 [&_span[aria-current]]:text-white [&_a:hover]:text-white">
            <Breadcrumbs items={[{ label: 'About Us' }]} />
          </div>
          <h1 className="font-display text-3xl font-extrabold sm:text-4xl lg:text-5xl">
            About {BUSINESS_CONFIG.name}
          </h1>
          <p className="mt-4 max-w-2xl text-base text-blue-100 sm:text-lg">
            {BUSINESS_CONFIG.tagline} in {BUSINESS_CONFIG.location.shortAddress}.
          </p>
        </div>
      </section>

      <AboutSection />

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-saffron-600 dark:text-saffron-400">
              Why Choose Us
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold text-navy-950 sm:text-3xl dark:text-white">
              What Sets Our Local Centre Apart
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div key={pillar.title} className="card-surface rounded-2xl p-6">
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy-50 text-navy-700 dark:bg-navy-800 dark:text-blue-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-base font-bold text-navy-900 dark:text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-12 rounded-3xl fintech-gradient p-8 text-white sm:p-10">
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div className="max-w-xl">
                <h2 className="font-display text-2xl font-bold">
                  Need Assistance With an Application?
                </h2>
                <p className="mt-2 text-sm text-blue-100 sm:text-base">
                  Send us a quick message on WhatsApp to check what documents to bring before
                  visiting our Barpeta Road centre.
                </p>
              </div>
              <WhatsAppButton label="Message Us on WhatsApp" size="lg" />
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};
