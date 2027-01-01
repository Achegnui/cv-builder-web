'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useLanguage } from '@/i18n/LanguageProvider';

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-card-border bg-card">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 font-heading text-lg font-bold text-ink"
            >
              <Image
                src="/images/new/icon.png"
                alt="CV Builder Logo"
                width={32}
                height={32}
                className="h-8 w-8 rounded-xl object-cover"
              />
              <span>{t.brand.name}</span>
            </Link>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
              {t.footer.description}
            </p>
            <div className="mt-4 text-xs text-muted space-y-1">
              <p>Email: <a href="mailto:juventamukum@gmail.com" className="text-teal-text hover:underline">juventamukum@gmail.com</a></p>
              <p>Tel: <a href="tel:+237680040174" className="text-teal-text hover:underline">+237 680 040 174</a></p>
            </div>
          </div>

          <div>
            <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-ink">
              {t.footer.productHeading}
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm text-muted">
              <li>
                <Link href="/#formats" className="hover:text-teal-text">
                  {t.nav.formats}
                </Link>
              </li>
              <li>
                <Link href="/#features" className="hover:text-teal-text">
                  {t.nav.features}
                </Link>
              </li>
              <li>
                <Link href="/#pricing" className="hover:text-teal-text">
                  {t.nav.pricing}
                </Link>
              </li>
              <li>
                <Link href="/#contact" className="hover:text-teal-text">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-ink">
              Legal
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm text-muted">
              <li>
                <Link href="/privacy" className="hover:text-teal-text">
                  <span>{t.footer.privacy}</span>
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-teal-text">
                  <span>{t.footer.terms}</span>
                </Link>
              </li>
              <li>
                <Link href="/refund" className="hover:text-teal-text">
                  <span>{t.footer.refund}</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-card-border pt-6 text-xs text-muted">
          {t.footer.copyright}
        </div>
      </div>
    </footer>
  );
}
