import React from 'react';
import { Moon, Sun } from 'lucide-react';

interface ThemeToggleProps {
  theme: 'light' | 'dark';
  onToggle: () => void;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ theme, onToggle }) => {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
      title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
      className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-100 hover:text-navy-900 focus:outline-none focus:ring-2 focus:ring-navy-500 dark:border-white/10 dark:bg-navy-800 dark:text-slate-200 dark:hover:bg-navy-700"
    >
      {theme === 'dark' ? <Sun className="h-4 w-4 text-saffron-400" /> : <Moon className="h-4 w-4" />}
    </button>
  );
};
