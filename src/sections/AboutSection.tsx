import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';
import { AboutIllustration } from '../components/AboutIllustration';

const REASONS = [
  'Friendly, patient assistance for first-time digital users',
  'Clean document scanning, PDF formatting, and accurate form entry',
  'Clear explanation of required documents before you apply',
  'Respectful handling of your paperwork with zero unnecessary data storage',
];

export const AboutSection: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  return (
    <section
      aria-labelledby="about-heading"
      className="bg-white py-16 sm:py-20 dark:bg-navy-900/40"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <AboutIllustration />
          </div>

          <div className="lg:col-span-7">
            <span className="text-xs font-bold uppercase tracking-widest text-saffron-600 dark:text-saffron-400">
              About {BUSINESS_CONFIG.name}
            </span>
            <h2
              id="about-heading"
              className="mt-2 font-display text-3xl font-bold text-navy-950 sm:text-4xl dark:text-white"
            >
              Bridging Everyday Digital Needs in Barpeta Road
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {BUSINESS_CONFIG.name} provides convenient digital service assistance to individuals,
              students, and families in Barpeta Road and surrounding areas of Assam. Whether you
              need help with an online government application, Assam citizen service request,
              insurance form, driving licence paperwork, or everyday printing and scanning, we are
              here to make the process clear and stress-free.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-white/10 dark:bg-navy-800/60">
                <h3 className="font-display text-sm font-bold text-navy-900 dark:text-white">
                  Our Mission
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  To make essential online services approachable, accurate, and accessible for
                  every household in our local community.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-white/10 dark:bg-navy-800/60">
                <h3 className="font-display text-sm font-bold text-navy-900 dark:text-white">
                  Our Commitment
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  Honest guidance, careful form verification with you, and strict respect for your
                  personal privacy.
                </p>
              </div>
            </div>

            <ul className="mt-6 space-y-2.5">
              {REASONS.map((reason) => (
                <li
                  key={reason}
                  className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <span>{reason}</span>
                </li>
              ))}
            </ul>

            {compact && (
              <div className="mt-7">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-xl border border-navy-200 bg-navy-50 px-5 py-2.5 text-sm font-semibold text-navy-900 transition-colors hover:bg-navy-900 hover:text-white dark:border-white/15 dark:bg-navy-800 dark:text-white dark:hover:bg-navy-700"
                >
                  <span>Read More About Us</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
