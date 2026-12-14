import React from 'react';

export const AboutIllustration: React.FC = () => {
  return (
    <div className="relative mx-auto w-full max-w-md">
      <div
        className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-navy-500/15 to-saffron-500/15 blur-xl"
        aria-hidden="true"
      />
      <div className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xl dark:border-white/10 dark:bg-navy-900">
        <svg
          viewBox="0 0 400 300"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto"
          role="img"
          aria-label="Illustration of local digital service desk helping citizens in Barpeta Road"
        >
          <rect width="400" height="300" rx="18" fill="#F8FAFC" />
          <rect x="20" y="20" width="360" height="260" rx="14" fill="#EFF6FF" />

          {/* Desk / Service Counter */}
          <rect x="55" y="185" width="290" height="65" rx="12" fill="#0A1936" />
          <rect x="75" y="202" width="120" height="10" rx="5" fill="#2F60B8" />
          <rect x="75" y="220" width="80" height="8" rx="4" fill="#60A5FA" fillOpacity="0.6" />

          {/* Monitor on Desk */}
          <rect x="145" y="95" width="110" height="78" rx="10" fill="#11264D" stroke="#2F60B8" strokeWidth="3" />
          <rect x="155" y="105" width="90" height="54" rx="5" fill="#FFFFFF" />
          <rect x="190" y="173" width="20" height="12" fill="#1A376D" />

          {/* Screen UI */}
          <rect x="163" y="114" width="44" height="7" rx="3.5" fill="#1A376D" />
          <rect x="163" y="127" width="74" height="6" rx="3" fill="#CBD5E1" />
          <rect x="163" y="138" width="58" height="6" rx="3" fill="#CBD5E1" />
          <circle cx="228" cy="144" r="9" fill="#F97316" />
          <path d="M224 144L227 147L232 141" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

          {/* Left Card: Citizen Friendly */}
          <rect x="44" y="54" width="92" height="58" rx="12" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
          <circle cx="68" cy="83" r="12" fill="#FFF7ED" />
          <circle cx="68" cy="83" r="5" fill="#F97316" />
          <rect x="88" y="75" width="36" height="6" rx="3" fill="#0A1936" />
          <rect x="88" y="86" width="26" height="5" rx="2.5" fill="#94A3B8" />

          {/* Right Card: Location Pin */}
          <rect x="266" y="48" width="96" height="62" rx="12" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
          <circle cx="290" cy="79" r="13" fill="#EFF6FF" />
          <path
            d="M290 71C286.7 71 284 73.7 284 77C284 81.5 290 88 290 88C290 88 296 81.5 296 77C296 73.7 293.3 71 290 71Z"
            fill="#1A376D"
          />
          <circle cx="290" cy="77" r="2.2" fill="#FFFFFF" />
          <rect x="310" y="71" width="38" height="6" rx="3" fill="#0A1936" />
          <rect x="310" y="82" width="30" height="5" rx="2.5" fill="#94A3B8" />

          {/* Accent Badge on Desk */}
          <rect x="248" y="204" width="76" height="26" rx="13" fill="#F97316" />
          <rect x="262" y="214" width="48" height="6" rx="3" fill="#FFFFFF" />
        </svg>
      </div>
    </div>
  );
};
