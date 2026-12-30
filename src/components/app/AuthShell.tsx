'use client';

import React from 'react';
import Link from 'next/link';
import { FileCheck2 } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageProvider';
import { LanguageSwitch } from '@/components/i18n/LanguageSwitch';
import { ThemeToggle } from '@/components/theme/ThemeToggle';
import { PageTransition } from '@/components/motion/MotionPrimitives';
import { Card } from '@/components/ui/Card';

export function AuthShell({ children }: { children: React.ReactNode }) {
  const { t } = useLanguage();

  return (
    <div className="flex min-h-screen flex-col bg-page">
      <header className="border-b border-card-border bg-page/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
          <Link
            href="/"
            className="flex items-center gap-2.5 font-heading text-lg font-bold text-ink"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-white">
              <FileCheck2 className="h-5 w-5" aria-hidden="true" />
            </span>
            <span>{t.brand.name}</span>
          </Link>
          <div className="flex items-center gap-2">
            <LanguageSwitch />
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="flex flex-1 items-center justify-center px-4 py-10">
        <PageTransition className="w-full max-w-md">
          <Card className="p-6 sm:p-8">{children}</Card>
        </PageTransition>
      </main>
    </div>
  );
}
