'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, AlertTriangle } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { useLanguage } from '@/i18n/LanguageProvider';
import { PageTransition } from '@/components/motion/MotionPrimitives';

type LegalDocKey = 'privacy' | 'terms' | 'refund';

export function LegalDraftPage({ docKey }: { docKey: LegalDocKey }) {
  const { t } = useLanguage();
  const doc = t.legal[docKey];

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 py-12 sm:py-16">
        <PageTransition className="mx-auto max-w-3xl px-4 sm:px-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-teal-text hover:underline"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{t.legal.backHome}</span>
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <h1 className="font-heading text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              {doc.title}
            </h1>
          </div>
          <p className="mt-2 text-xs font-medium text-muted">{doc.updated}</p>

          <div className="mt-8 space-y-5">
            {doc.sections.map((section) => (
              <Card key={section.heading}>
                <h2 className="font-heading text-lg font-bold text-ink">{section.heading}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">{section.body}</p>
              </Card>
            ))}
          </div>
        </PageTransition>
      </main>
      <Footer />
    </div>
  );
}
