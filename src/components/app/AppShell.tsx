'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Briefcase,
  CreditCard,
  FileCheck2,
  FileText,
  Home,
  Settings,
  ShieldCheck,
  Stethoscope,
  User,
} from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageProvider';
import { appMessages } from '@/i18n/appMessages';
import { LanguageSwitch } from '@/components/i18n/LanguageSwitch';
import { ThemeToggle } from '@/components/theme/ThemeToggle';
import { useAppData } from './AppDataProvider';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { language } = useLanguage();
  const m = appMessages[language];
  const { entitlement, showTour, setShowTour } = useAppData();
  const [tourStep, setTourStep] = useState<1 | 2>(1);

  const sidebarItems = [
    { href: '/app', label: m.nav.home, icon: Home, exact: true },
    { href: '/app/cvs', label: m.nav.cvs, icon: FileText },
    { href: '/app/vault', label: m.nav.vault, icon: ShieldCheck },
    { href: '/app/profile', label: m.nav.profile, icon: User },
    { href: '/app/doctor', label: m.nav.doctor, icon: Stethoscope },
    { href: '/app/jobs', label: m.nav.jobs, icon: Briefcase },
    { href: '/app/pricing', label: m.nav.pricing, icon: CreditCard },
    { href: '/app/settings', label: m.nav.settings, icon: Settings },
  ];

  const mobileTabs = [
    { href: '/app', label: m.nav.home, icon: Home, exact: true },
    { href: '/app/cvs', label: m.nav.cvs, icon: FileText },
    { href: '/app/vault', label: m.nav.vault, icon: ShieldCheck },
    { href: '/app/settings', label: m.nav.me, icon: User },
  ];

  const isActive = (href: string, exact?: boolean) =>
    exact ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <div className="flex min-h-screen flex-col bg-page">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-card-border bg-page/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <Link
              href="/app"
              className="flex items-center gap-2 font-heading text-lg font-bold text-ink"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-white">
                <FileCheck2 className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="hidden sm:inline">CV Builder</span>
            </Link>
            <Link href="/app/pricing">
              <Badge tone={entitlement ? 'mint' : 'amber'}>
                {entitlement ? m.nav.passActive : m.nav.freeTier}
              </Badge>
            </Link>
          </div>

          <div className="flex items-center gap-2">
            <LanguageSwitch />
            <ThemeToggle />
          </div>
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-7xl flex-1">
        {/* Desktop Sidebar */}
        <aside
          aria-label="App navigation"
          className="hidden w-60 shrink-0 border-r border-card-border bg-card/50 p-4 md:block"
        >
          <nav className="space-y-1">
            {sidebarItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href, item.exact);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 rounded-2xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                    active
                      ? 'bg-primary text-white'
                      : 'text-muted hover:bg-mint/60 hover:text-ink'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 px-4 py-6 pb-24 sm:px-6 md:pb-10">{children}</main>
      </div>

      {/* Mobile Bottom Nav */}
      <nav
        aria-label="Mobile app navigation"
        className="fixed bottom-0 left-0 right-0 z-30 border-t border-card-border bg-card/95 backdrop-blur-md md:hidden"
      >
        <div className="grid h-16 grid-cols-4">
          {mobileTabs.map((tab) => {
            const Icon = tab.icon;
            const active = isActive(tab.href, tab.exact);
            return (
              <Link
                key={tab.href}
                href={tab.href}
                className={`flex flex-col items-center justify-center gap-1 text-[11px] font-semibold ${
                  active ? 'text-teal-text' : 'text-muted'
                }`}
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
                <span>{tab.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Optional Replayable App Tour */}
      {showTour && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
        >
          <div className="w-full max-w-md rounded-[20px] border border-card-border bg-card p-6 shadow-xl">
            <Badge tone="amber">
              {tourStep} / 2
            </Badge>
            <h2 className="mt-3 font-heading text-xl font-bold text-ink">
              {tourStep === 1 ? m.dashboard.tourStep1Title : m.dashboard.tourStep2Title}
            </h2>
            <p className="mt-2 text-sm text-muted">
              {tourStep === 1 ? m.dashboard.tourStep1Body : m.dashboard.tourStep2Body}
            </p>
            <div className="mt-6 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  setShowTour(false);
                  setTourStep(1);
                }}
                className="text-sm font-semibold text-muted hover:text-ink cursor-pointer"
              >
                {m.dashboard.skipTour}
              </button>
              {tourStep === 1 ? (
                <Button size="sm" onClick={() => setTourStep(2)}>
                  {m.dashboard.next}
                </Button>
              ) : (
                <Button
                  size="sm"
                  onClick={() => {
                    setShowTour(false);
                    setTourStep(1);
                  }}
                >
                  {m.dashboard.done}
                </Button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
