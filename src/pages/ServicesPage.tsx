import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { PageTransition } from '../components/PageTransition';
import { ServiceCard } from '../components/ServiceCard';
import { WhatsAppButton } from '../components/WhatsAppButton';
import {
  SERVICE_CATEGORIES,
  SERVICES,
  type ServiceCategoryId,
} from '../data/services';
import { useSEO } from '../hooks/useSEO';

export const ServicesPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategoryId | 'all'>('all');
  const [query, setQuery] = useState('');

  useSEO({
    title: 'All Services',
    description:
      'Explore government services, Assam Sewa Setu assistance, LIC & insurance support, driving licence & vehicle services, and digital printing/scanning at Madhav eServices CSC in Barpeta Road.',
    path: '/services',
  });

  const filteredCategories = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SERVICE_CATEGORIES.filter(
      (cat) => selectedCategory === 'all' || cat.id === selectedCategory
    )
      .map((cat) => {
        const items = SERVICES.filter((s) => {
          if (s.categoryId !== cat.id) return false;
          if (!q) return true;
          return (
            s.name.toLowerCase().includes(q) ||
            s.shortDescription.toLowerCase().includes(q)
          );
        });
        return { category: cat, items };
      })
      .filter((group) => group.items.length > 0);
  }, [selectedCategory, query]);

  return (
    <PageTransition>
      <section className="fintech-gradient py-14 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="[&_nav]:mb-4 [&_ol]:text-blue-200 [&_span[aria-current]]:text-white [&_a:hover]:text-white">
            <Breadcrumbs items={[{ label: 'All Services' }]} />
          </div>
          <h1 className="font-display text-3xl font-extrabold sm:text-4xl lg:text-5xl">
            Our Digital & Citizen Services
          </h1>
          <p className="mt-4 max-w-2xl text-base text-blue-100 sm:text-lg">
            Comprehensive local assistance across six service categories in Barpeta Road, Assam.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Search and Filter Bar */}
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="relative w-full md:max-w-sm">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search services (e.g. PAN, Sewa Setu, LIC)..."
                aria-label="Search services"
                className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 focus:border-navy-500 focus:outline-none focus:ring-2 focus:ring-navy-500/20 dark:border-white/15 dark:bg-navy-900 dark:text-white"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                  selectedCategory === 'all'
                    ? 'fintech-gradient text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-navy-800 dark:text-slate-300 dark:hover:bg-navy-700'
                }`}
              >
                All Categories
              </button>
              {SERVICE_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    selectedCategory === cat.id
                      ? 'fintech-gradient text-white shadow-sm'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-navy-800 dark:text-slate-300 dark:hover:bg-navy-700'
                  }`}
                >
                  {cat.shortName}
                </button>
              ))}
            </div>
          </div>

          {/* Categorized Service Sections */}
          {filteredCategories.length === 0 ? (
            <div className="card-surface mt-12 rounded-2xl p-10 text-center">
              <p className="font-display text-lg font-bold text-navy-900 dark:text-white">
                No matching services found
              </p>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                Try another search term or message us directly on WhatsApp to ask about your
                specific requirement.
              </p>
              <div className="mt-5 flex justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setSelectedCategory('all');
                  }}
                  className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 dark:border-white/15 dark:text-slate-200"
                >
                  Reset Filters
                </button>
                <WhatsAppButton label="Ask on WhatsApp" size="md" />
              </div>
            </div>
          ) : (
            <div className="mt-12 space-y-14">
              {filteredCategories.map(({ category, items }) => (
                <div key={category.id} id={category.id}>
                  <div className="mb-6 border-b border-slate-200 pb-4 dark:border-white/10">
                    <h2 className="font-display text-2xl font-bold text-navy-950 dark:text-white">
                      {category.name}
                    </h2>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                      {category.description}
                    </p>
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {items.map((service) => (
                      <ServiceCard key={service.id} service={service} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </PageTransition>
  );
};
