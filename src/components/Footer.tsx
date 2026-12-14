import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';
import { BrandLogo } from './BrandLogo';
import { WhatsAppButton } from './WhatsAppButton';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-navy-950 text-slate-300 dark:border-white/10">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <BrandLogo variant="light" />
            <p className="text-sm leading-relaxed text-slate-400">
              {BUSINESS_CONFIG.tagline}. Providing convenient digital service assistance, online
              applications, and document support in {BUSINESS_CONFIG.location.shortAddress}.
            </p>
            <WhatsAppButton label="Enquire on WhatsApp" size="sm" />
          </div>

          {/* Quick Links */}
          <div>
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/" className="transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition-colors hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="transition-colors hover:text-white">
                  All Services
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-white">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & Policies */}
          <div>
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Information & Policies
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/privacy-policy" className="transition-colors hover:text-white">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms-and-conditions" className="transition-colors hover:text-white">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link to="/disclaimer" className="transition-colors hover:text-white">
                  Disclaimer
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Centre Details
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-saffron-400" />
                <span>{BUSINESS_CONFIG.location.fullAddressPlaceholder}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-saffron-400" />
                <a href={BUSINESS_CONFIG.contact.phoneHref} className="hover:text-white">
                  {BUSINESS_CONFIG.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-saffron-400" />
                <a href={`mailto:${BUSINESS_CONFIG.contact.email}`} className="hover:text-white">
                  {BUSINESS_CONFIG.contact.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-saffron-400" />
                <span>{BUSINESS_CONFIG.hours.summary}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Disclaimer Strip */}
        <div className="mt-10 rounded-xl border border-white/10 bg-navy-900/70 p-4 text-xs leading-relaxed text-slate-400">
          <strong className="text-slate-200">Important Notice:</strong> {BUSINESS_CONFIG.name} is an
          independent local digital service and application assistance centre in{' '}
          {BUSINESS_CONFIG.location.town}. This website is not an official government portal. Final
          approval, verification, and processing timelines depend on the respective authority.
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>
            © {currentYear} {BUSINESS_CONFIG.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a
              href={BUSINESS_CONFIG.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              Facebook
            </a>
            <a
              href={BUSINESS_CONFIG.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              Instagram
            </a>
            <a
              href={BUSINESS_CONFIG.social.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              YouTube
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
