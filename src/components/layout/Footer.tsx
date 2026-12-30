'use client';

import React from 'react';
import Link from 'next/link';
import { FileCheck2 } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageProvider';
import { Badge } from '@/components/ui/Badge';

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
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary text-white">
                <FileCheck2 className="h-4 w-4" aria-hidden="true" />
              </span>
              <span>{t.brand.name}</span>
            </Link>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
              {t.footer.description}
            </p>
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
                <Link href="/app" className="hover:text-teal-text">
                  {t.nav.useOnWeb}
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-teal-text">
                  {t.nav.adminDemo}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-ink">
              {t.footer.legalHeading}
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm text-muted">
              <li>
                <Link href="/privacy" className="inline-flex items-center gap-2 hover:text-teal-text">
                  <span>{t.footer.privacy}</span>
                  <Badge tone="amber">{t.footer.draftTag}</Badge>
                </Link>
              </li>
              <li>
                <Link href="/terms" className="inline-flex items-center gap-2 hover:text-teal-text">
                  <span>{t.footer.terms}</span>
                  <Badge tone="amber">{t.footer.draftTag}</Badge>
                </Link>
              </li>
              <li>
                <Link href="/refund" className="inline-flex items-center gap-2 hover:text-teal-text">
                  <span>{t.footer.refund}</span>
                  <Badge tone="amber">{t.footer.draftTag}</Badge>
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
