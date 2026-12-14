import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { BUSINESS_CONFIG } from '../config/business';

export const LoadingScreen: React.FC = () => {
  const [visible, setVisible] = useState(true);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const duration = prefersReducedMotion ? 150 : 850;
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, duration);

    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="app-loader"
          role="status"
          aria-live="polite"
          aria-label="Loading Madhav eServices CSC"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.1 : 0.4, ease: 'easeOut' }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-navy-950 px-6 text-white"
        >
          {/* Ambient background glow */}
          <div
            className="pointer-events-none absolute h-96 w-96 rounded-full bg-navy-500/20 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 right-1/4 h-72 w-72 rounded-full bg-saffron-500/15 blur-3xl"
            aria-hidden="true"
          />

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.92, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="relative flex flex-col items-center text-center"
          >
            {/* Brand Icon with subtle pulsing ring */}
            <div className="relative mb-6 flex h-20 w-20 items-center justify-center">
              {!prefersReducedMotion && (
                <motion.span
                  aria-hidden="true"
                  initial={{ scale: 0.9, opacity: 0.6 }}
                  animate={{ scale: 1.28, opacity: 0 }}
                  transition={{ duration: 1.4, repeat: Infinity, ease: 'easeOut' }}
                  className="absolute inset-0 rounded-2xl border border-saffron-400/50"
                />
              )}
              <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl fintech-gradient border border-white/15 shadow-2xl shadow-navy-900/60">
                <svg
                  viewBox="0 0 40 40"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-11 w-11"
                  aria-hidden="true"
                >
                  <path
                    d="M8 29V12.5C8 11.4 8.9 10.5 10 10.5H11.2C11.9 10.5 12.6 10.9 13 11.5L20 22.5L27 11.5C27.4 10.9 28.1 10.5 28.8 10.5H30C31.1 10.5 32 11.4 32 12.5V29"
                    stroke="white"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="20" cy="10" r="2.6" fill="#FB923C" />
                  <path
                    d="M15 29H25"
                    stroke="#FB923C"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>

            <h2 className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              Madhav eServices{' '}
              <span className="text-saffron-400">CSC</span>
            </h2>
            <p className="mt-1.5 text-xs font-medium tracking-wider text-blue-200/80 uppercase">
              {BUSINESS_CONFIG.tagline}
            </p>

            {/* Sleek progress bar */}
            <div className="mt-7 h-1.5 w-48 overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{
                  duration: prefersReducedMotion ? 0.1 : 0.75,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="h-full w-full rounded-full bg-gradient-to-r from-blue-400 via-saffron-400 to-saffron-500"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
