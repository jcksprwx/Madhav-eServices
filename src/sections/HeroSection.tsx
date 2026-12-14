import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, ShieldCheck } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';
import { HeroIllustration } from '../components/HeroIllustration';
import { WhatsAppButton } from '../components/WhatsAppButton';

export const HeroSection: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-navy-50/40 to-slate-50 py-14 sm:py-20 lg:py-24 dark:from-navy-950 dark:via-navy-900/60 dark:to-navy-950">
      {/* Subtle decorative background */}
      <div
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-blue-400/10 blur-3xl dark:bg-blue-500/10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-0 h-80 w-80 rounded-full bg-saffron-400/10 blur-3xl dark:bg-saffron-500/10"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Content */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-navy-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-navy-800 shadow-xs dark:border-white/15 dark:bg-navy-900 dark:text-blue-200">
              <MapPin className="h-3.5 w-3.5 text-saffron-500" />
              <span>{BUSINESS_CONFIG.location.shortAddress}</span>
            </div>

            <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight text-navy-950 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12] dark:text-white">
              Your Digital Services,{' '}
              <span className="bg-gradient-to-r from-navy-700 via-navy-500 to-saffron-500 bg-clip-text text-transparent dark:from-blue-300 dark:via-blue-400 dark:to-saffron-400">
                Made Simple.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              Your trusted local partner for government services, digital applications, insurance
              assistance and everyday online solutions.
            </p>

            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <Link
                to="/services"
                className="inline-flex items-center justify-center gap-2 rounded-xl fintech-gradient px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-navy-900/20 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-navy-500 focus:ring-offset-2 dark:focus:ring-offset-navy-950"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <WhatsAppButton
                label="Contact Us on WhatsApp"
                variant="outline"
                size="lg"
              />
            </div>

            <div className="mt-8 flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
              <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
              <span>
                Independent local assistance centre — clear guidance, respectful service, and
                privacy-conscious support.
              </span>
            </div>
          </div>

          {/* Right Illustration */}
          <div className="lg:col-span-6">
            <HeroIllustration />
          </div>
        </div>
      </div>
    </section>
  );
};
