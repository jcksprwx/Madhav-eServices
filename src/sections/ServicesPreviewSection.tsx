import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import {
  SERVICE_CATEGORIES,
  SERVICES,
  type ServiceCategoryId,
} from '../data/services';
import { ServiceCard } from '../components/ServiceCard';

export const ServicesPreviewSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategoryId | 'all'>('all');

  const filteredServices =
    selectedCategory === 'all'
      ? SERVICES.slice(0, 6)
      : SERVICES.filter((s) => s.categoryId === selectedCategory);

  const getCategoryShortName = (catId: ServiceCategoryId) =>
    SERVICE_CATEGORIES.find((c) => c.id === catId)?.shortName;

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-white py-16 sm:py-20 dark:bg-navy-900/40"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-saffron-600 dark:text-saffron-400">
              Our Services
            </span>
            <h2
              id="services-heading"
              className="mt-2 font-display text-3xl font-bold text-navy-950 sm:text-4xl dark:text-white"
            >
              Everyday Digital & Citizen Assistance
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
              Browse our six core service categories. Click any service to view typical requirements
              or send a direct WhatsApp enquiry.
            </p>
          </div>

          <Link
            to="/services"
            className="inline-flex items-center gap-2 self-start rounded-xl border border-navy-200 bg-navy-50 px-4 py-2.5 text-sm font-semibold text-navy-900 transition-colors hover:bg-navy-900 hover:text-white dark:border-white/15 dark:bg-navy-800 dark:text-white dark:hover:bg-navy-700"
          >
            <span>View All Services</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter services by category"
          className="mt-8 flex flex-wrap gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => setSelectedCategory('all')}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
              selectedCategory === 'all'
                ? 'fintech-gradient text-white shadow-sm'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-navy-800 dark:text-slate-300 dark:hover:bg-navy-700'
            }`}
          >
            Featured Services
          </button>

          {SERVICE_CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={selectedCategory === category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                selectedCategory === category.id
                  ? 'fintech-gradient text-white shadow-sm'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-navy-800 dark:text-slate-300 dark:hover:bg-navy-700'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Service Cards Grid */}
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredServices.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              categoryLabel={getCategoryShortName(service.categoryId)}
            />
          ))}
        </div>

        <p className="mt-8 text-xs text-slate-500 dark:text-slate-400">
          Note: Service availability depends on the respective portal and eligibility guidelines.
          Please contact our centre to confirm document requirements before visiting.
        </p>
      </div>
    </section>
  );
};
