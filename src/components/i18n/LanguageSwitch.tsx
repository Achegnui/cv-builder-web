'use client';

import React from 'react';
import { useLanguage } from '@/i18n/LanguageProvider';

export function LanguageSwitch() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t.nav.languageLabel}
      className="inline-flex h-10 items-center rounded-full border border-input-border bg-card p-1"
    >
      <button
        type="button"
        onClick={() => setLanguage('en')}
        aria-pressed={language === 'en'}
        className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${
          language === 'en'
            ? 'bg-primary text-white'
            : 'text-muted hover:text-ink'
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLanguage('fr')}
        aria-pressed={language === 'fr'}
        className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${
          language === 'fr'
            ? 'bg-primary text-white'
            : 'text-muted hover:text-ink'
        }`}
      >
        FR
      </button>
    </div>
  );
}
