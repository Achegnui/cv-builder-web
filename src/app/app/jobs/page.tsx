'use client';

import React, { useState } from 'react';
import { CheckCircle2, AlertTriangle, XCircle } from 'lucide-react';
import { AppShell } from '@/components/app/AppShell';
import { useAppData } from '@/components/app/AppDataProvider';
import { useLanguage } from '@/i18n/LanguageProvider';
import { appMessages } from '@/i18n/appMessages';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { PageTransition } from '@/components/motion/MotionPrimitives';

export default function JobMatchPage() {
  const { language } = useLanguage();
  const m = appMessages[language].jobs;
  const { activeMatchReport, saveAndAnalyzeJob } = useAppData();

  const [jobTitle, setJobTitle] = useState('');
  const [jobBody, setJobBody] = useState('');
  const [tailorState, setTailorState] = useState<'idle' | 'accepted' | 'rejected'>('idle');

  async function handleAnalyze(e: React.FormEvent) {
    e.preventDefault();
    if (!jobTitle.trim() || !jobBody.trim()) return;
    await saveAndAnalyzeJob(jobTitle.trim(), jobBody.trim());
    setJobTitle('');
    setJobBody('');
    setTailorState('idle');
  }

  return (
    <AppShell>
      <PageTransition className="space-y-6">
        <h1 className="font-heading text-2xl font-bold text-ink sm:text-3xl">{m.title}</h1>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Paste Job Posting */}
          <Card className="lg:col-span-5">
            <h2 className="font-heading text-lg font-bold text-ink">{m.pasteTitle}</h2>
            <p className="mt-1 text-xs text-muted">{m.pasteBody}</p>
            <form onSubmit={handleAnalyze} className="mt-4 space-y-3">
              <div>
                <label className="block text-xs font-semibold text-muted">{m.jobTitleLabel}</label>
                <input
                  type="text"
                  required
                  value={jobTitle}
                  onChange={(e) => setJobTitle(e.target.value)}
                  placeholder="Frontend Developer, Remote"
                  className="mt-1 w-full rounded-[14px] border border-input-border bg-page px-3.5 py-2.5 text-sm text-ink"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-muted">{m.jobDescLabel}</label>
                <textarea
                  rows={5}
                  required
                  value={jobBody}
                  onChange={(e) => setJobBody(e.target.value)}
                  placeholder="Paste requirements..."
                  className="mt-1 w-full rounded-[14px] border border-input-border bg-page p-3.5 text-sm text-ink"
                />
              </div>
              <Button type="submit" size="sm" className="w-full">
                {m.analyzeCta}
              </Button>
            </form>
          </Card>

          {/* Match Report & Fit Check */}
          <div className="space-y-6 lg:col-span-7">
            {activeMatchReport && (
              <>
                <Card className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-teal-text">
                        {m.matchReport}
                      </p>
                      <h2 className="font-heading text-xl font-bold text-ink">
                        {activeMatchReport.jobTitle}
                      </h2>
                    </div>
                    <Badge tone="amber">
                      {activeMatchReport.fitPercent}% {m.honestEstimate}
                    </Badge>
                  </div>

                  <div className="space-y-2.5">
                    {activeMatchReport.items.map((item) => (
                      <div
                        key={item.requirement}
                        className="flex items-center justify-between gap-3 rounded-[14px] border border-card-border bg-page px-4 py-3"
                      >
                        <div className="flex items-center gap-3">
                          {item.status === 'strong' ? (
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-text" />
                          ) : item.status === 'partial' ? (
                            <AlertTriangle className="h-4 w-4 shrink-0 text-amber" />
                          ) : (
                            <XCircle className="h-4 w-4 shrink-0 text-alert-accent" />
                          )}
                          <div>
                            <p className="text-sm font-semibold text-ink">{item.requirement}</p>
                            <p className="text-xs text-muted">{item.evidence}</p>
                          </div>
                        </div>
                        <Badge
                          tone={
                            item.status === 'strong'
                              ? 'mint'
                              : item.status === 'partial'
                                ? 'amber'
                                : 'alert'
                          }
                        >
                          {item.status}
                        </Badge>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-xl bg-mint/50 p-4 text-xs space-y-1">
                    <p className="font-bold text-teal-text">{m.bestNextStep}</p>
                    <p className="text-ink">{activeMatchReport.nextStep}</p>
                    <p className="pt-1 font-bold text-teal-text">{m.worthApplying}</p>
                    <p className="text-ink">{activeMatchReport.worthApplying}</p>
                  </div>
                </Card>

                {/* Before / After Tailor my CV */}
                <Card className="space-y-4">
                  <h3 className="font-heading text-lg font-bold text-ink">{m.tailorCv}</h3>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-[14px] border border-card-border bg-page p-4">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-muted">
                        {m.before}
                      </p>
                      <p className="mt-2 text-sm text-muted">Built web apps for clients.</p>
                    </div>
                    <div className="rounded-[14px] border border-primary bg-mint/40 p-4">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-teal-text">
                        {m.after}
                      </p>
                      <p className="mt-2 text-sm font-medium text-ink">
                        Built a property portal in Next.js used by 500 users.
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Button size="sm" onClick={() => setTailorState('accepted')}>
                      {m.accept}
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => setTailorState('rejected')}>
                      {m.reject}
                    </Button>
                    {tailorState === 'accepted' && (
                      <span className="text-xs font-semibold text-teal-text">
                        {m.acceptedNotice}
                      </span>
                    )}
                  </div>
                </Card>
              </>
            )}
          </div>
        </div>
      </PageTransition>
    </AppShell>
  );
}
