import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export const BackToTop: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      title="Back to top"
      className="fixed bottom-20 right-5 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-navy-900 shadow-md backdrop-blur transition-all duration-200 hover:-translate-y-0.5 hover:bg-navy-900 hover:text-white focus:outline-none focus:ring-2 focus:ring-navy-500 dark:border-white/15 dark:bg-navy-800/95 dark:text-white dark:hover:bg-navy-600"
    >
      <ArrowUp className="h-4 w-4" />
    </button>
  );
};
