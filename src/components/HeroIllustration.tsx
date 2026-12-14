import React from 'react';

export const HeroIllustration: React.FC = () => {
  return (
    <div className="relative mx-auto w-full max-w-lg">
      {/* Soft ambient glow */}
      <div
        className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-navy-500/20 via-blue-400/15 to-saffron-400/20 blur-2xl dark:from-navy-500/30 dark:to-saffron-500/20"
        aria-hidden="true"
      />

      <div className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white/90 p-6 shadow-2xl shadow-navy-900/10 backdrop-blur-md dark:border-white/10 dark:bg-navy-900/85">
        {/* Top window bar */}
        <div className="mb-5 flex items-center justify-between border-b border-slate-100 pb-3 dark:border-white/10">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-saffron-500" />
            <span className="h-2.5 w-2.5 rounded-full bg-navy-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          </div>
          <span className="rounded-full bg-navy-50 px-3 py-1 text-[11px] font-semibold text-navy-700 dark:bg-navy-800 dark:text-blue-200">
            Digital Citizen Assistance
          </span>
        </div>

        {/* Custom SVG Digital India & Citizen Services Scene */}
        <svg
          viewBox="0 0 460 320"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto"
          role="img"
          aria-label="Illustration representing digital services and citizen assistance at Madhav eServices CSC"
        >
          <defs>
            <linearGradient id="heroCardGrad" x1="0" y1="0" x2="460" y2="320" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0A1936" />
              <stop offset="100%" stopColor="#23498F" />
            </linearGradient>
            <linearGradient id="saffronGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FB923C" />
              <stop offset="100%" stopColor="#EA580C" />
            </linearGradient>
          </defs>

          {/* Background Grid */}
          <rect x="0" y="0" width="460" height="320" rx="20" fill="url(#heroCardGrad)" />
          <circle cx="390" cy="60" r="90" fill="#2F60B8" fillOpacity="0.22" />
          <circle cx="70" cy="270" r="80" fill="#F97316" fillOpacity="0.14" />

          {/* Connecting Network Lines */}
          <path
            d="M110 110 C170 70, 250 70, 320 115"
            stroke="#60A5FA"
            strokeOpacity="0.35"
            strokeWidth="2"
            strokeDasharray="5 5"
          />
          <path
            d="M115 215 C185 245, 275 245, 345 205"
            stroke="#FB923C"
            strokeOpacity="0.45"
            strokeWidth="2"
            strokeDasharray="5 5"
          />

          {/* Central Citizen Portal Card */}
          <rect x="130" y="70" width="200" height="175" rx="16" fill="#FFFFFF" fillOpacity="0.97" />
          <rect x="130" y="70" width="200" height="36" rx="16" fill="#EFF6FF" />
          <rect x="130" y="92" width="200" height="14" fill="#EFF6FF" />

          {/* Header Dots */}
          <circle cx="148" cy="88" r="4" fill="#1A376D" />
          <rect x="158" y="84" width="84" height="8" rx="4" fill="#1A376D" fillOpacity="0.8" />
          <rect x="285" y="83" width="32" height="10" rx="5" fill="#F97316" />

          {/* Form Lines Inside Card */}
          <rect x="148" y="122" width="110" height="10" rx="5" fill="#CBD5E1" />
          <rect x="148" y="140" width="164" height="8" rx="4" fill="#E2E8F0" />
          <rect x="148" y="156" width="140" height="8" rx="4" fill="#E2E8F0" />

          {/* Verified Check Badge */}
          <rect x="148" y="180" width="164" height="44" rx="10" fill="#F0FDF4" stroke="#BBF7D0" strokeWidth="1.5" />
          <circle cx="170" cy="202" r="11" fill="#16A34A" />
          <path
            d="M165 202L168.5 205.5L175.5 198.5"
            stroke="white"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="190" y="194" width="96" height="7" rx="3.5" fill="#15803D" fillOpacity="0.85" />
          <rect x="190" y="206" width="68" height="6" rx="3" fill="#4ADE80" />

          {/* Floating Left Card: Document / PAN */}
          <g transform="translate(26, 108)">
            <rect width="84" height="68" rx="12" fill="#11264D" stroke="#3B82F6" strokeOpacity="0.45" strokeWidth="1.5" />
            <rect x="12" y="14" width="24" height="18" rx="4" fill="url(#saffronGrad)" />
            <rect x="42" y="16" width="28" height="5" rx="2.5" fill="#93C5FD" />
            <rect x="42" y="25" width="20" height="4" rx="2" fill="#60A5FA" fillOpacity="0.6" />
            <rect x="12" y="42" width="58" height="5" rx="2.5" fill="#E2E8F0" fillOpacity="0.7" />
            <rect x="12" y="51" width="40" height="4" rx="2" fill="#94A3B8" fillOpacity="0.6" />
          </g>

          {/* Floating Right Card: Shield / Support */}
          <g transform="translate(348, 134)">
            <rect width="86" height="76" rx="12" fill="#11264D" stroke="#FB923C" strokeOpacity="0.5" strokeWidth="1.5" />
            <path
              d="M43 16L58 22V33C58 42.5 51.6 50.8 43 54C34.4 50.8 28 42.5 28 33V22L43 16Z"
              fill="#F97316"
              fillOpacity="0.22"
              stroke="#FB923C"
              strokeWidth="2"
            />
            <path
              d="M38 34L41.5 37.5L48.5 30.5"
              stroke="#FFFFFF"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <rect x="20" y="60" width="46" height="5" rx="2.5" fill="#E2E8F0" fillOpacity="0.8" />
          </g>

          {/* Bottom Bar */}
          <rect x="130" y="264" width="200" height="30" rx="15" fill="#FFFFFF" fillOpacity="0.12" />
          <circle cx="152" cy="279" r="5" fill="#FB923C" />
          <rect x="166" y="275" width="140" height="8" rx="4" fill="#FFFFFF" fillOpacity="0.75" />
        </svg>

        {/* Bottom mini-tags */}
        <div className="mt-4 grid grid-cols-3 gap-2 text-center">
          <div className="rounded-xl bg-slate-50 px-2 py-2 dark:bg-navy-800/70">
            <p className="text-xs font-semibold text-navy-900 dark:text-white">Guided Forms</p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">Clear checklists</p>
          </div>
          <div className="rounded-xl bg-slate-50 px-2 py-2 dark:bg-navy-800/70">
            <p className="text-xs font-semibold text-navy-900 dark:text-white">Local Support</p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">Barpeta Road</p>
          </div>
          <div className="rounded-xl bg-slate-50 px-2 py-2 dark:bg-navy-800/70">
            <p className="text-xs font-semibold text-navy-900 dark:text-white">Privacy First</p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">No data hoarding</p>
          </div>
        </div>
      </div>
    </div>
  );
};
