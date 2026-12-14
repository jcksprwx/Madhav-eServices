import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
  ShieldAlert,
} from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';
import { SERVICES } from '../data/services';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { buildWhatsAppUrl } from '../utils/whatsapp';

interface FormState {
  name: string;
  phone: string;
  service: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  message?: string;
}

const SENSITIVE_PATTERN = /\b(aadhaar|aadhar|pan\s*number|password|otp|pin\s*code\s*is|cvv)\b/i;

export const ContactSection: React.FC<{ showHeading?: boolean }> = ({ showHeading = true }) => {
  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    service: SERVICES[0]?.name ?? 'General Enquiry',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};

    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }

    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 13) {
      nextErrors.phone = 'Please enter a valid 10-digit mobile number.';
    }

    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please describe your enquiry briefly (at least 10 characters).';
    } else if (SENSITIVE_PATTERN.test(form.message)) {
      nextErrors.message =
        'For your security, please do not include Aadhaar numbers, PAN numbers, passwords, or OTPs in this form.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  const prefilledWhatsAppUrl = buildWhatsAppUrl(
    undefined,
    `Hello ${BUSINESS_CONFIG.name}, my name is ${form.name.trim()} (${form.phone.trim()}). I would like to enquire about ${form.service}: ${form.message.trim()}`
  );

  return (
    <section aria-labelledby="contact-heading" className="py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {showHeading && (
          <div className="mb-12 max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-saffron-600 dark:text-saffron-400">
              Get In Touch
            </span>
            <h2
              id="contact-heading"
              className="mt-2 font-display text-3xl font-bold text-navy-950 sm:text-4xl dark:text-white"
            >
              Visit or Message {BUSINESS_CONFIG.name}
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
              Have a question about documents or service availability in Barpeta Road? Reach out
              via WhatsApp, phone, or the enquiry form below.
            </p>
          </div>
        )}

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Column: Info + Map */}
          <div className="space-y-6 lg:col-span-5">
            <div className="card-surface rounded-2xl p-6 space-y-5">
              <h3 className="font-display text-xl font-bold text-navy-950 dark:text-white">
                {BUSINESS_CONFIG.name}
              </h3>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-saffron-500" />
                  <div>
                    <p className="font-semibold text-navy-900 dark:text-white">Centre Address</p>
                    <p className="mt-0.5 text-slate-600 dark:text-slate-300">
                      {BUSINESS_CONFIG.location.fullAddressPlaceholder}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-saffron-500" />
                  <div>
                    <p className="font-semibold text-navy-900 dark:text-white">Phone & WhatsApp</p>
                    <p className="mt-0.5 text-slate-600 dark:text-slate-300">
                      Phone: {BUSINESS_CONFIG.contact.phoneDisplay}
                    </p>
                    <p className="text-slate-600 dark:text-slate-300">
                      WhatsApp: {BUSINESS_CONFIG.contact.whatsappDisplay}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-saffron-500" />
                  <div>
                    <p className="font-semibold text-navy-900 dark:text-white">Email</p>
                    <a
                      href={`mailto:${BUSINESS_CONFIG.contact.email}`}
                      className="mt-0.5 block text-navy-700 hover:underline dark:text-blue-300"
                    >
                      {BUSINESS_CONFIG.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-saffron-500" />
                  <div>
                    <p className="font-semibold text-navy-900 dark:text-white">Business Hours</p>
                    <p className="mt-0.5 text-slate-600 dark:text-slate-300">
                      {BUSINESS_CONFIG.hours.weekdays}
                    </p>
                    <p className="text-slate-600 dark:text-slate-300">
                      {BUSINESS_CONFIG.hours.saturday}
                    </p>
                    <p className="text-slate-600 dark:text-slate-300">
                      {BUSINESS_CONFIG.hours.sunday}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <WhatsAppButton label="Chat on WhatsApp" size="md" className="flex-1" />
                <a
                  href={BUSINESS_CONFIG.contact.phoneHref}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-navy-200 bg-navy-50 px-4 py-2.5 text-sm font-semibold text-navy-900 transition-colors hover:bg-navy-900 hover:text-white dark:border-white/15 dark:bg-navy-800 dark:text-white dark:hover:bg-navy-700"
                >
                  <Phone className="h-4 w-4" />
                  <span>Call Centre</span>
                </a>
              </div>
            </div>

            {/* Google Maps Embed */}
            <div className="card-surface overflow-hidden rounded-2xl">
              <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3 dark:border-white/10">
                <span className="text-xs font-semibold text-navy-900 dark:text-white">
                  Location Map — {BUSINESS_CONFIG.location.shortAddress}
                </span>
                <a
                  href={BUSINESS_CONFIG.location.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-navy-700 hover:underline dark:text-blue-300"
                >
                  <span>Open Maps</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
              <iframe
                title="Madhav eServices CSC Location Map"
                src={BUSINESS_CONFIG.location.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-60 w-full border-0"
              />
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="card-surface rounded-2xl p-6 sm:p-8">
              <h3 className="font-display text-xl font-bold text-navy-950 dark:text-white">
                Send an Enquiry
              </h3>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
                Ask about document requirements, timings, or service availability.
              </p>

              {/* Security Warning Banner */}
              <div className="mt-5 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/80 p-3.5 text-xs leading-relaxed text-amber-900 dark:border-amber-500/30 dark:bg-amber-950/40 dark:text-amber-200">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                <span>
                  <strong>Privacy Reminder:</strong> Never enter Aadhaar numbers, PAN numbers,
                  passwords, OTPs, bank details, or identity document uploads in this form.
                </span>
              </div>

              {submitted ? (
                <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 dark:border-emerald-500/30 dark:bg-emerald-950/30">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    <div>
                      <h4 className="font-display text-lg font-bold text-emerald-950 dark:text-emerald-200">
                        Enquiry Ready to Send
                      </h4>
                      <p className="mt-1 text-sm text-emerald-800 dark:text-emerald-300">
                        Thank you, <strong>{form.name}</strong>. Because this is a privacy-first
                        static website with no server database, your details are not stored online.
                        Click below to send your enquiry directly to our WhatsApp desk.
                      </p>
                      <div className="mt-5 flex flex-wrap gap-3">
                        <a
                          href={prefilledWhatsAppUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-500"
                        >
                          <Send className="h-4 w-4" />
                          <span>Send via WhatsApp</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => {
                            setSubmitted(false);
                            setForm({
                              name: '',
                              phone: '',
                              service: SERVICES[0]?.name ?? 'General Enquiry',
                              message: '',
                            });
                          }}
                          className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-white/15 dark:bg-navy-800 dark:text-slate-200"
                        >
                          New Enquiry
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-semibold text-navy-900 dark:text-slate-200"
                      >
                        Your Name <span className="text-saffron-500">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="e.g. Rahul Das"
                        aria-invalid={Boolean(errors.name)}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 transition-colors focus:border-navy-500 focus:outline-none focus:ring-2 focus:ring-navy-500/20 dark:border-white/15 dark:bg-navy-800 dark:text-white"
                      />
                      {errors.name && (
                        <p className="mt-1.5 flex items-center gap-1 text-xs text-red-600 dark:text-red-400">
                          <AlertCircle className="h-3.5 w-3.5" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-sm font-semibold text-navy-900 dark:text-slate-200"
                      >
                        Mobile Number <span className="text-saffron-500">*</span>
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="10-digit mobile number"
                        aria-invalid={Boolean(errors.phone)}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 transition-colors focus:border-navy-500 focus:outline-none focus:ring-2 focus:ring-navy-500/20 dark:border-white/15 dark:bg-navy-800 dark:text-white"
                      />
                      {errors.phone && (
                        <p className="mt-1.5 flex items-center gap-1 text-xs text-red-600 dark:text-red-400">
                          <AlertCircle className="h-3.5 w-3.5" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-sm font-semibold text-navy-900 dark:text-slate-200"
                    >
                      Service Category / Topic
                    </label>
                    <select
                      id="contact-service"
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 transition-colors focus:border-navy-500 focus:outline-none focus:ring-2 focus:ring-navy-500/20 dark:border-white/15 dark:bg-navy-800 dark:text-white"
                    >
                      {SERVICES.map((s) => (
                        <option key={s.id} value={s.name}>
                          {s.name}
                        </option>
                      ))}
                      <option value="General Enquiry">General Enquiry</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-semibold text-navy-900 dark:text-slate-200"
                    >
                      Your Enquiry <span className="text-saffron-500">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Briefly describe what assistance you need (do not share ID numbers or OTPs)..."
                      aria-invalid={Boolean(errors.message)}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 transition-colors focus:border-navy-500 focus:outline-none focus:ring-2 focus:ring-navy-500/20 dark:border-white/15 dark:bg-navy-800 dark:text-white"
                    />
                    {errors.message && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs text-red-600 dark:text-red-400">
                        <AlertCircle className="h-3.5 w-3.5" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl fintech-gradient px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-navy-900/15 transition-all hover:opacity-95 focus:outline-none focus:ring-2 focus:ring-navy-500 sm:w-auto"
                  >
                    <Send className="h-4 w-4" />
                    <span>Continue to Send Enquiry</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
