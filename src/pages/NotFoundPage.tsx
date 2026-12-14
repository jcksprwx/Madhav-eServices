import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Home } from 'lucide-react';
import { PageTransition } from '../components/PageTransition';
import { useSEO } from '../hooks/useSEO';

export const NotFoundPage: React.FC = () => {
  useSEO({
    title: 'Page Not Found',
    description: 'The page you requested could not be found on Madhav eServices CSC.',
    path: '/404',
    noIndex: true,
  });

  return (
    <PageTransition>
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-xl px-4 text-center sm:px-6">
          <span className="inline-flex rounded-full bg-saffron-50 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-saffron-600 dark:bg-saffron-500/15 dark:text-saffron-400">
            404 Error
          </span>
          <h1 className="mt-4 font-display text-4xl font-extrabold text-navy-950 sm:text-5xl dark:text-white">
            Page Not Found
          </h1>
          <p className="mt-4 text-base text-slate-600 dark:text-slate-300">
            Sorry, the page you are looking for does not exist or may have been moved.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-xl fintech-gradient px-5 py-3 text-sm font-semibold text-white shadow-md"
            >
              <Home className="h-4 w-4" />
              <span>Go to Home</span>
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-xl border border-navy-200 bg-white px-5 py-3 text-sm font-semibold text-navy-900 hover:bg-slate-50 dark:border-white/15 dark:bg-navy-800 dark:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Browse Services</span>
            </Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};
