'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageProvider';
import { LanguageSwitch } from '@/components/i18n/LanguageSwitch';
import { ThemeToggle } from '@/components/theme/ThemeToggle';
import { ButtonLink } from '@/components/ui/Button';

export function Navbar() {
  const { t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [hovered, setHovered] = React.useState('');

  const navLinks = [
    { href: '/#formats', label: t.nav.formats },
    { href: '/#features', label: t.nav.features },
    { href: '/#pricing', label: t.nav.pricing },
    { href: '/#faq', label: t.nav.faq },
    { href: '/#android-app', label: t.nav.androidApp },
    { href: '/#contact', label: 'Contact' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-page/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2.5 font-heading text-lg font-bold tracking-tight text-ink"
        >
          <Image
            src="/images/site/icon.png"
            alt="CV Builder Logo"
            width={36}
            height={36}
            className="h-9 w-9 rounded-xl object-cover"
          />
          <span>{t.brand.name}</span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center md:flex" onMouseLeave={() => setHovered('')}>
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} onMouseEnter={() => setHovered(link.href)} className="relative px-3 py-2 text-sm font-medium text-ink">
              {hovered === link.href && <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-mint" />}
              <span className="relative">{link.label}</span>
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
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
          </nav>
        </div>
      )}
    </header>
  );
}
