'use client';

import React from 'react';
import Link from 'next/link';
import { AlertCircle, ArrowRight, Briefcase, FilePlus2, ShieldCheck, Stethoscope, User } from 'lucide-react';
import { AppShell } from '@/components/app/AppShell';
import { useAppData } from '@/components/app/AppDataProvider';
import { useLanguage } from '@/i18n/LanguageProvider';
import { appMessages } from '@/i18n/appMessages';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { ButtonLink } from '@/components/ui/Button';
import { PageTransition, Skeleton } from '@/components/motion/MotionPrimitives';

export default function DashboardPage() {
  const { language } = useLanguage();
  const m = appMessages[language].dashboard;
  const { loading, profile, doctorScore, doctorIssues, activeMatchReport } = useAppData();

  const openIssues = doctorIssues.filter((i) => !i.resolved);
  const firstName = (profile?.display_name || 'Alex').split(' ')[0];

  return (
    <AppShell>
      <PageTransition className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-heading text-2xl font-bold text-ink sm:text-3xl">
              {m.greeting}, {firstName}
            </h1>
          </div>
          <ButtonLink href="/app/cvs" size="sm">
            <FilePlus2 className="h-4 w-4" aria-hidden="true" />
            <span>{m.createNewCv}</span>
          </ButtonLink>
        </div>

        {loading ? (
          <div className="grid gap-6 md:grid-cols-2">
            <Skeleton className="h-48" />
            <Skeleton className="h-48" />
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-12">
            {/* CV Health Card */}
            <Card className="lg:col-span-7">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-teal-text">
                    {m.cvHealth}
                  </p>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="font-heading text-4xl font-bold text-ink">
                      {doctorScore}
                    </span>
                    <span className="text-sm text-muted">{m.outOf100}</span>
                  </div>
                </div>
                <Link
                  href="/app/doctor"
                  className="inline-flex items-center gap-1.5 rounded-full bg-mint px-3.5 py-2 text-xs font-semibold text-teal-text hover:bg-mint/80"
                >
                  <Stethoscope className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{m.tapToSeeWhy}</span>
                </Link>
              </div>

              <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-mint">
                <div
                  className="h-full rounded-full bg-primary transition-all duration-500"
                  style={{ width: `${doctorScore}%` }}
                />
              </div>

              <div className="mt-5">
                <p className="text-xs font-bold uppercase tracking-wider text-muted">
                  {openIssues.length} {m.issuesToFix}
                </p>
                <div className="mt-2.5 space-y-2">
                  {openIssues.length === 0 ? (
                    <p className="text-sm text-teal-text font-medium">
                      All checks passed!
                    </p>
                  ) : (
                    openIssues.map((issue) => (
                      <Link
                        key={issue.id}
                        href="/app/doctor"
                        className="flex items-center justify-between gap-3 rounded-[14px] border border-card-border bg-page px-4 py-3 hover:border-primary/50 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <AlertCircle className="h-4 w-4 shrink-0 text-alert-accent" aria-hidden="true" />
                          <div>
                            <p className="text-sm font-semibold text-ink">{issue.title}</p>
                            <p className="text-xs text-muted">{issue.summary}</p>
                          </div>
                        </div>
                        <ArrowRight className="h-4 w-4 text-muted" aria-hidden="true" />
                      </Link>
                    ))
                  )}
                </div>
              </div>
            </Card>

            {/* Job Match & Quick Actions */}
            <div className="space-y-6 lg:col-span-5">
              <Card>
                <div className="flex items-center justify-between">
                  <p className="text-xs font-bold uppercase tracking-wider text-teal-text">
                    {m.compareWithJob}
                  </p>
                  <Briefcase className="h-4 w-4 text-teal-text" aria-hidden="true" />
                </div>
                {activeMatchReport ? (
                  <div className="mt-3">
                    <h2 className="font-heading text-lg font-bold text-ink">
                      {activeMatchReport.jobTitle}
                    </h2>
                    <div className="mt-2 flex items-center gap-2">
                      <Badge tone="amber">
                        {activeMatchReport.fitPercent}
                        {m.matchSuffix}
                      </Badge>
                    </div>
                    <p className="mt-3 text-xs text-muted">
                      {activeMatchReport.worthApplying}
                    </p>
                    <div className="mt-4">
                      <ButtonLink href="/app/jobs" size="sm" variant="secondary">
                        <span>{m.compareWithJob}</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </ButtonLink>
                    </div>
                  </div>
                ) : null}
              </Card>

              <Card>
                <p className="text-xs font-bold uppercase tracking-wider text-muted">
                  {m.quickActions}
                </p>
                <div className="mt-3 grid grid-cols-2 gap-3">
                  <Link
                    href="/app/vault"
                    className="flex flex-col gap-2 rounded-[14px] border border-card-border bg-page p-3.5 hover:border-primary/50 transition-colors"
                  >
                    <ShieldCheck className="h-5 w-5 text-teal-text" aria-hidden="true" />
                    <span className="text-sm font-semibold text-ink">{m.openVault}</span>
                  </Link>
                  <Link
                    href="/app/profile"
                    className="flex flex-col gap-2 rounded-[14px] border border-card-border bg-page p-3.5 hover:border-primary/50 transition-colors"
                  >
                    <User className="h-5 w-5 text-teal-text" aria-hidden="true" />
                    <span className="text-sm font-semibold text-ink">{m.editProfile}</span>
                  </Link>
                </div>
              </Card>
            </div>
          </div>
        )}
      </PageTransition>
    </AppShell>
  );
}
