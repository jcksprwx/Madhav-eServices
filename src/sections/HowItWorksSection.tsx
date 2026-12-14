import React from 'react';
import { CheckSquare, FileStack, Info, MessageSquare, MousePointerClick } from 'lucide-react';

const STEPS = [
  {
    step: '01',
    icon: MousePointerClick,
    title: 'Choose Your Service',
    description:
      'Browse our service categories online to find the application or digital assistance you need.',
  },
  {
    step: '02',
    icon: MessageSquare,
    title: 'Contact Our Centre',
    description:
      'Reach out on WhatsApp or call us to confirm availability, timing, and the documents to carry.',
  },
  {
    step: '03',
    icon: FileStack,
    title: 'Bring Required Documents',
    description:
      'Visit Madhav eServices CSC in Barpeta Road with your original documents and supporting details.',
  },
  {
    step: '04',
    icon: CheckSquare,
    title: 'Get Application Assistance',
    description:
      'We assist with scanning, form entry, review, and printing your submission acknowledgement.',
  },
];

export const HowItWorksSection: React.FC = () => {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-saffron-600 dark:text-saffron-400">
            Simple 4-Step Process
          </span>
          <h2
            id="how-it-works-heading"
            className="mt-2 font-display text-3xl font-bold text-navy-950 sm:text-4xl dark:text-white"
          >
            How It Works
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            A straightforward, transparent workflow designed to save your time and avoid repeat
            visits.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="card-surface relative rounded-2xl p-6 transition-transform duration-200 hover:-translate-y-1"
              >
                <div className="mb-5 flex items-center justify-between">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl fintech-gradient text-white shadow-sm">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="font-display text-2xl font-extrabold text-slate-200 dark:text-navy-700">
                    {item.step}
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold text-navy-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-10 flex items-start gap-3 rounded-2xl border border-navy-200/80 bg-navy-50/70 p-4 text-sm text-navy-900 dark:border-white/10 dark:bg-navy-900/70 dark:text-slate-200">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-saffron-500" aria-hidden="true" />
          <p>
            <strong>Processing & Approval Notice:</strong> Madhav eServices CSC provides local
            digital and application assistance. Final verification, approval, and processing
            timelines depend entirely on the relevant department or authority.
          </p>
        </div>
      </div>
    </section>
  );
};
