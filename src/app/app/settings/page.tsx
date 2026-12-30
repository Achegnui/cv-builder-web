'use client';

import React from 'react';
import Link from 'next/link';
import { ChevronRight, LogOut, PlayCircle, Shield, User } from 'lucide-react';
import { AppShell } from '@/components/app/AppShell';
import { useAppData } from '@/components/app/AppDataProvider';
import { useLanguage } from '@/i18n/LanguageProvider';
import { appMessages } from '@/i18n/appMessages';
import { LanguageSwitch } from '@/components/i18n/LanguageSwitch';
import { ThemeToggle } from '@/components/theme/ThemeToggle';
import { Card } from '@/components/ui/Card';
import { PageTransition } from '@/components/motion/MotionPrimitives';

export default function SettingsPage() {
  const { language } = useLanguage();
  const m = appMessages[language].settings;
  const { profile, setShowTour } = useAppData();

  const name = profile?.display_name ?? 'Alex Morgan';
  const initials = name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <AppShell>
      <PageTransition className="mx-auto max-w-2xl space-y-6">
        <h1 className="font-heading text-2xl font-bold text-ink sm:text-3xl">{m.title}</h1>

        <Card className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary font-heading text-lg font-bold text-white">
            {initials}
          </div>
          <div>
            <p className="font-heading text-lg font-bold text-ink">{name}</p>
            <p className="text-sm text-muted">alex@example.com</p>
          </div>
        </Card>

        <Card className="divide-y divide-card-border p-0">
          <Link
            href="/app/account"
            className="flex items-center justify-between px-6 py-4 hover:bg-mint/40 transition-colors"
          >
            <div className="flex items-center gap-3">
              <User className="h-5 w-5 text-teal-text" aria-hidden="true" />
              <span className="text-sm font-semibold text-ink">{m.accountTitle}</span>
            </div>
            <ChevronRight className="h-4 w-4 text-muted" aria-hidden="true" />
          </Link>

          <div className="flex items-center justify-between px-6 py-4">
            <span className="text-sm font-semibold text-ink">{m.language}</span>
            <LanguageSwitch />
          </div>

          <div className="flex items-center justify-between px-6 py-4">
            <span className="text-sm font-semibold text-ink">{m.theme}</span>
            <ThemeToggle />
          </div>

          <button
            type="button"
            onClick={() => setShowTour(true)}
            className="flex w-full items-center justify-between px-6 py-4 text-left hover:bg-mint/40 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <PlayCircle className="h-5 w-5 text-teal-text" aria-hidden="true" />
              <span className="text-sm font-semibold text-ink">{m.replayTour}</span>
            </div>
            <ChevronRight className="h-4 w-4 text-muted" aria-hidden="true" />
          </button>

          <Link
            href="/privacy"
            className="flex items-center justify-between px-6 py-4 hover:bg-mint/40 transition-colors"
          >
            <div className="flex items-center gap-3">
              <Shield className="h-5 w-5 text-teal-text" aria-hidden="true" />
              <span className="text-sm font-semibold text-ink">{m.privacyLink}</span>
            </div>
            <ChevronRight className="h-4 w-4 text-muted" aria-hidden="true" />
          </Link>

          <Link
            href="/app/login"
            className="flex items-center gap-3 px-6 py-4 text-sm font-semibold text-alert-accent hover:bg-alert-surface/40 transition-colors"
          >
            <LogOut className="h-5 w-5" aria-hidden="true" />
            <span>{m.logOut}</span>
          </Link>
        </Card>
      </PageTransition>
    </AppShell>
  );
}
