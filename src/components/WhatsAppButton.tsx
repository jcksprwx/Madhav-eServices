import React from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/whatsapp';

interface WhatsAppButtonProps {
  serviceName?: string;
  customMessage?: string;
  label?: string;
  variant?: 'primary' | 'outline' | 'subtle' | 'floating';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({
  serviceName,
  customMessage,
  label = 'WhatsApp',
  variant = 'primary',
  size = 'md',
  className = '',
}) => {
  const href = buildWhatsAppUrl(serviceName, customMessage);

  if (variant === 'floating') {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Madhav eServices CSC on WhatsApp"
        className={`fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-emerald-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-900/25 transition-transform duration-200 hover:scale-105 hover:bg-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2 dark:focus:ring-offset-navy-950 ${className}`}
      >
        <MessageCircle className="h-5 w-5 shrink-0" />
        <span className="hidden sm:inline">WhatsApp Us</span>
      </a>
    );
  }

  const sizeClasses = {
    sm: 'px-3 py-1.5 text-xs rounded-lg gap-1.5',
    md: 'px-4 py-2.5 text-sm rounded-xl gap-2',
    lg: 'px-6 py-3.5 text-base rounded-xl gap-2.5',
  }[size];

  const variantClasses = {
    primary:
      'bg-emerald-600 text-white hover:bg-emerald-500 shadow-sm shadow-emerald-900/15',
    outline:
      'border border-emerald-600/30 bg-emerald-50/70 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-500/30 dark:bg-emerald-950/40 dark:text-emerald-300 dark:hover:bg-emerald-900/50',
    subtle:
      'bg-slate-100 text-slate-800 hover:bg-emerald-50 hover:text-emerald-700 dark:bg-navy-800 dark:text-slate-200 dark:hover:bg-emerald-950/60 dark:hover:text-emerald-300',
  }[variant];

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 dark:focus:ring-offset-navy-950 ${sizeClasses} ${variantClasses} ${className}`}
    >
      <MessageCircle className={size === 'sm' ? 'h-3.5 w-3.5 shrink-0' : 'h-4 w-4 shrink-0'} />
      <span>{label}</span>
    </a>
  );
};
