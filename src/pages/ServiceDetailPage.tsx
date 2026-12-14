import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, FileText, Info, Phone } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { PageTransition } from '../components/PageTransition';
import { ServiceCard } from '../components/ServiceCard';
import { ServiceIcon } from '../components/ServiceIcon';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { BUSINESS_CONFIG } from '../config/business';
import {
  getCategoryById,
  getServiceBySlug,
  getServicesByCategory,
} from '../data/services';
import { useSEO } from '../hooks/useSEO';

export const ServiceDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const service = slug ? getServiceBySlug(slug) : undefined;
  const category = service ? getCategoryById(service.categoryId) : undefined;

  useSEO({
    title: service ? service.name : 'Service Not Found',
    description: service
      ? `${service.shortDescription} Available at ${BUSINESS_CONFIG.name}, ${BUSINESS_CONFIG.location.shortAddress}.`
      : BUSINESS_CONFIG.seo.defaultDescription,
    path: service ? `/services/${service.slug}` : '/services',
    noIndex: !service,
  });

  if (!service) {
    return (
      <PageTransition>
        <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
          <h1 className="font-display text-3xl font-bold text-navy-950 dark:text-white">
            Service Not Found
          </h1>
          <p className="mt-3 text-slate-600 dark:text-slate-300">
            The service you requested could not be found. Browse all available services below.
          </p>
          <Link
            to="/services"
            className="mt-6 inline-flex items-center gap-2 rounded-xl fintech-gradient px-5 py-3 text-sm font-semibold text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to All Services</span>
          </Link>
        </div>
      </PageTransition>
    );
  }

  const related = getServicesByCategory(service.categoryId).filter(
    (item) => item.id !== service.id
  );

  return (
    <PageTransition>
      <section className="fintech-gradient py-12 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="[&_nav]:mb-4 [&_ol]:text-blue-200 [&_span[aria-current]]:text-white [&_a:hover]:text-white">
            <Breadcrumbs
              items={[
                { label: 'Services', to: '/services' },
                { label: service.name },
              ]}
            />
          </div>

          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-4">
              <div className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-saffron-300 backdrop-blur">
                <ServiceIcon name={service.iconName} className="h-7 w-7" />
              </div>
              <div>
                {category && (
                  <span className="text-xs font-bold uppercase tracking-wider text-saffron-300">
                    {category.name}
                  </span>
                )}
                <h1 className="mt-1 font-display text-3xl font-extrabold sm:text-4xl">
                  {service.name}
                </h1>
                <p className="mt-2 max-w-2xl text-base text-blue-100">
                  {service.shortDescription}
                </p>
              </div>
            </div>

            <div className="shrink-0">
              <WhatsAppButton
                serviceName={service.whatsappTopic}
                label="Enquire on WhatsApp"
                size="lg"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-8">
              <div className="card-surface rounded-2xl p-6 sm:p-8">
                <h2 className="font-display text-xl font-bold text-navy-950 dark:text-white">
                  Overview
                </h2>
                <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                  {service.fullDescription}
                </p>

                <h3 className="mt-8 font-display text-lg font-bold text-navy-950 dark:text-white">
                  How We Assist You
                </h3>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {service.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 rounded-xl bg-slate-50 p-3 text-sm text-slate-700 dark:bg-navy-800/70 dark:text-slate-200"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="card-surface rounded-2xl p-6 sm:p-8">
                <div className="flex items-center gap-2.5">
                  <FileText className="h-5 w-5 text-saffron-500" />
                  <h2 className="font-display text-xl font-bold text-navy-950 dark:text-white">
                    Typical Documents & Details Needed
                  </h2>
                </div>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                  Exact requirements may vary depending on your case. Please confirm with our
                  centre before visiting.
                </p>
                <ul className="mt-4 space-y-2.5">
                  {service.typicalRequirements.map((req) => (
                    <li
                      key={req}
                      className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-saffron-500" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-navy-200 bg-navy-50/70 p-5 text-sm text-navy-900 dark:border-white/10 dark:bg-navy-900 dark:text-slate-200">
                <Info className="mt-0.5 h-5 w-5 shrink-0 text-saffron-500" />
                <p>{service.importantNote}</p>
              </div>
            </div>

            {/* Sidebar */}
            <aside className="space-y-6 lg:col-span-4">
              <div className="card-surface rounded-2xl p-6">
                <h3 className="font-display text-lg font-bold text-navy-950 dark:text-white">
                  Quick Enquiry
                </h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                  Message {BUSINESS_CONFIG.name} on WhatsApp with a prefilled enquiry for{' '}
                  <strong>{service.name}</strong>.
                </p>
                <div className="mt-5 space-y-3">
                  <WhatsAppButton
                    serviceName={service.whatsappTopic}
                    label="WhatsApp About This Service"
                    size="md"
                    className="w-full"
                  />
                  <a
                    href={BUSINESS_CONFIG.contact.phoneHref}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-navy-200 bg-navy-50 px-4 py-2.5 text-sm font-semibold text-navy-900 transition-colors hover:bg-navy-900 hover:text-white dark:border-white/15 dark:bg-navy-800 dark:text-white"
                  >
                    <Phone className="h-4 w-4" />
                    <span>Call Our Centre</span>
                  </a>
                </div>
                <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
                  Location: {BUSINESS_CONFIG.location.shortAddress}
                </p>
              </div>

              <Link
                to="/services"
                className="inline-flex items-center gap-2 text-sm font-semibold text-navy-700 hover:underline dark:text-blue-300"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>View All Service Categories</span>
              </Link>
            </aside>
          </div>

          {related.length > 0 && (
            <div className="mt-16 border-t border-slate-200 pt-12 dark:border-white/10">
              <h2 className="font-display text-2xl font-bold text-navy-950 dark:text-white">
                More in {category?.name}
              </h2>
              <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((item) => (
                  <ServiceCard key={item.id} service={item} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </PageTransition>
  );
};
