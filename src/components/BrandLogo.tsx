import React from 'react';

interface BrandLogoProps {
  className?: string;
  showText?: boolean;
  variant?: 'default' | 'light';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  className = '',
  showText = true,
  variant = 'default',
}) => {
  const titleColor =
    variant === 'light'
      ? 'text-white'
      : 'text-navy-900 dark:text-white';
  const subtitleColor =
    variant === 'light'
      ? 'text-blue-200'
      : 'text-slate-500 dark:text-slate-400';

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl fintech-gradient shadow-md shadow-navy-900/20">
        <svg
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          aria-hidden="true"
        >
          {/* Stylized M + Digital Shield/Node */}
          <path
            d="M8 29V12.5C8 11.4 8.9 10.5 10 10.5H11.2C11.9 10.5 12.6 10.9 13 11.5L20 22.5L27 11.5C27.4 10.9 28.1 10.5 28.8 10.5H30C31.1 10.5 32 11.4 32 12.5V29"
            stroke="white"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Saffron digital spark / node */}
          <circle cx="20" cy="10" r="2.6" fill="#FB923C" />
          <path
            d="M15 29H25"
            stroke="#FB923C"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {showText && (
        <div className="flex flex-col leading-tight">
          <span className={`font-display text-base sm:text-lg font-bold tracking-tight ${titleColor}`}>
            Madhav eServices{' '}
            <span className="text-saffron-500 font-extrabold">CSC</span>
          </span>
          <span className={`text-[11px] font-medium tracking-wide ${subtitleColor}`}>
            Barpeta Road, Assam
          </span>
        </div>
      )}
    </div>
  );
};
