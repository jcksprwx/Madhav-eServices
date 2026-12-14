import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { ServiceItem } from '../data/services';
import { ServiceIcon } from './ServiceIcon';
import { WhatsAppButton } from './WhatsAppButton';

interface ServiceCardProps {
  service: ServiceItem;
  categoryLabel?: string;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service, categoryLabel }) => {
  return (
    <article className="card-surface group flex h-full flex-col justify-between rounded-2xl p-6 transition-all duration-200 hover:-translate-y-1 hover:border-navy-500/30 hover:shadow-xl hover:shadow-navy-900/10 dark:hover:border-blue-400/30">
      <div>
        <div className="mb-4 flex items-start justify-between gap-3">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-navy-50 text-navy-700 transition-colors duration-200 group-hover:bg-navy-900 group-hover:text-white dark:bg-navy-800 dark:text-blue-300 dark:group-hover:bg-saffron-500 dark:group-hover:text-white">
            <ServiceIcon name={service.iconName} className="h-6 w-6" aria-hidden="true" />
          </div>
          {categoryLabel && (
            <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600 dark:bg-navy-800 dark:text-slate-300">
              {categoryLabel}
            </span>
          )}
        </div>

        <h3 className="font-display text-lg font-bold text-navy-900 dark:text-white">
          {service.name}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {service.shortDescription}
        </p>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-2.5 pt-4 border-t border-slate-100 dark:border-white/10">
        <Link
          to={`/services/${service.slug}`}
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-navy-200 bg-navy-50/70 px-3.5 py-2 text-xs font-semibold text-navy-800 transition-colors hover:bg-navy-900 hover:text-white focus:outline-none focus:ring-2 focus:ring-navy-500 dark:border-white/10 dark:bg-navy-800 dark:text-slate-100 dark:hover:bg-navy-600"
        >
          <span>Learn More</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </Link>

        <WhatsAppButton
          serviceName={service.whatsappTopic}
          label="Enquire"
          variant="outline"
          size="sm"
        />
      </div>
    </article>
  );
};
