import React from 'react';
import { CheckCircle2, HeartHandshake, Layers, MapPin } from 'lucide-react';

const TRUST_ITEMS = [
  {
    icon: MapPin,
    title: 'Convenient Local Digital Assistance',
    description:
      'Accessible in-person support right in Barpeta Road so you do not have to navigate complex portals alone.',
  },
  {
    icon: HeartHandshake,
    title: 'Customer-Focused Support',
    description:
      'Patient, transparent guidance for individuals, students, and families at every step of the application.',
  },
  {
    icon: Layers,
    title: 'Multiple Service Categories',
    description:
      'From PAN and Assam citizen services to insurance, vehicle forms, printing, and scanning under one roof.',
  },
  {
    icon: CheckCircle2,
    title: 'Convenient Application Assistance',
    description:
      'Careful form entry, document formatting, and clear checklists so your submissions are neat and accurate.',
  },
];

export const TrustSection: React.FC = () => {
  return (
    <section aria-labelledby="trust-heading" className="py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-widest text-saffron-600 dark:text-saffron-400">
            Why Visit Madhav eServices CSC
          </span>
          <h2
            id="trust-heading"
            className="mt-2 font-display text-2xl font-bold text-navy-950 sm:text-3xl dark:text-white"
          >
            Dependable Digital Support in Your Neighbourhood
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="card-surface rounded-2xl p-6 transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-saffron-50 text-saffron-600 dark:bg-saffron-500/15 dark:text-saffron-400">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-base font-bold text-navy-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
