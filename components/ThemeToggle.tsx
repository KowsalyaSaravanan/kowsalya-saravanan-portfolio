import React, { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { motion, useTransform } from 'framer-motion';

const STORAGE_KEY = 'kowsalya-portfolio-theme';

type Theme = 'dark' | 'light';

const currentTheme = (): Theme => document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';

const ThemeToggle = ({ mouseX }: { mouseX: any }) => {
  const ref = React.useRef<HTMLButtonElement>(null);
  const [theme, setTheme] = useState<Theme>(currentTheme);
  const [isMobile, setIsMobile] = useState(() => window.innerWidth < 768);

  useEffect(() => {
    const checkWidth = () => setIsMobile(window.innerWidth < 768);
    const syncStorage = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY) return;
      const next = event.newValue === 'light' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      document.documentElement.style.colorScheme = next;
      setTheme(next);
    };

    window.addEventListener('resize', checkWidth);
    window.addEventListener('storage', syncStorage);
    return () => {
      window.removeEventListener('resize', checkWidth);
      window.removeEventListener('storage', syncStorage);
    };
  }, []);

  const distance = useTransform(mouseX, (value: number) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return value - bounds.x - bounds.width / 2;
  });
  const width = useTransform(distance, [-150, 0, 150], isMobile ? [38, 38, 38] : [40, 56, 40]);
  const label = theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';
  const Icon = theme === 'dark' ? Sun : Moon;

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    document.documentElement.style.colorScheme = next;
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // The toggle still works when storage is unavailable.
    }
    setTheme(next);
  };

  return (
    <motion.button
      ref={ref}
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      aria-pressed={theme === 'light'}
      title={label}
      style={{ width: isMobile ? 38 : width }}
      className="portfolio-theme-toggle aspect-square rounded-lg bg-white/10 backdrop-blur-md border border-accent/40 flex items-center justify-center relative group cursor-pointer hover:bg-white/20 transition-colors flex-shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
    >
      <Icon size={isMobile ? 17 : 18} className="text-accent transition-colors" aria-hidden="true" />
      <span className="absolute -top-9 left-1/2 -translate-x-1/2 px-2 py-1 bg-black/80 text-white text-xs rounded-md opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-10" aria-hidden="true">
        {theme === 'dark' ? 'Light theme' : 'Dark theme'}
      </span>
    </motion.button>
  );
};

export default ThemeToggle;
