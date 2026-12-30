'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { FileCheck2, Menu, X } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageProvider';
import { LanguageSwitch } from '@/components/i18n/LanguageSwitch';
import { ThemeToggle } from '@/components/theme/ThemeToggle';
import { ButtonLink } from '@/components/ui/Button';

export function Navbar() {
  const { t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { href: '/#formats', label: t.nav.formats },
    { href: '/#features', label: t.nav.features },
    { href: '/#pricing', label: t.nav.pricing },
    { href: '/#faq', label: t.nav.faq },
    { href: '/#android-app', label: t.nav.androidApp },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-card-border bg-page/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2.5 font-heading text-lg font-bold tracking-tight text-ink"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-white">
            <FileCheck2 className="h-5 w-5" aria-hidden="true" />
          </span>
          <span>{t.brand.name}</span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted transition-colors hover:text-teal-text"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden sm:flex items-center gap-2">
            <ButtonLink href="/app" size="sm" variant="primary">
              {t.nav.useOnWeb}
            </ButtonLink>
          </div>
          <LanguageSwitch />
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label="Toggle navigation menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-input-border bg-card text-ink md:hidden cursor-pointer"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-card-border bg-card px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-3 py-2 text-sm font-medium text-ink hover:bg-mint/60"
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-2">
              <ButtonLink href="/app" size="md" variant="primary" className="w-full">
                {t.nav.useOnWeb}
              </ButtonLink>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
