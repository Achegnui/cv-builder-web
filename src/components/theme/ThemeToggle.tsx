'use client';

import React, { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from './ThemeProvider';
import { useLanguage } from '@/i18n/LanguageProvider';

export function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme();
  const { t } = useLanguage();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={mounted ? (isDark ? t.nav.switchToLight : t.nav.switchToDark) : t.nav.toggleTheme}
      title={mounted ? (isDark ? t.nav.switchToLight : t.nav.switchToDark) : t.nav.toggleTheme}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-input-border bg-card text-ink transition-colors hover:bg-mint/60 cursor-pointer"
    >
      {mounted ? (
        isDark ? (
          <Sun className="h-4 w-4 text-amber" aria-hidden="true" />
        ) : (
          <Moon className="h-4 w-4 text-teal-text" aria-hidden="true" />
        )
      ) : (
        <span className="h-4 w-4" />
      )}
    </button>
  );
}
