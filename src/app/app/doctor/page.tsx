'use client';

import React, { useState } from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { AppShell } from '@/components/app/AppShell';
import { useAppData } from '@/components/app/AppDataProvider';
import { useLanguage } from '@/i18n/LanguageProvider';
import { appMessages } from '@/i18n/appMessages';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { PageTransition } from '@/components/motion/MotionPrimitives';

export default function DoctorPage() {
  const { language } = useLanguage();
  const m = appMessages[language].doctor;
  const { cvs, doctorScore, doctorIssues, resolveDoctorIssue } = useAppData();
  const [selectedCvId, setSelectedCvId] = useState(cvs[0]?.id ?? 'cv-1');

  const openIssues = doctorIssues.filter((i) => !i.resolved);

  return (
    <AppShell>
      <PageTransition className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="font-heading text-2xl font-bold text-ink sm:text-3xl">{m.title}</h1>
          {cvs.length > 0 && (
            <select
              aria-label={m.selectCv}
              value={selectedCvId}
              onChange={(e) => setSelectedCvId(e.target.value)}
              className="rounded-full border border-input-border bg-card px-4 py-2 text-sm font-semibold text-ink"
            >
              {cvs.map((cv) => (
                <option key={cv.id} value={cv.id}>
                  {cv.name}
                </option>
              ))}
            </select>
          )}
        </div>

        <Card>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-teal-text">
                {m.scoreLabel}
              </p>
              <p className="mt-1 font-heading text-4xl font-bold text-ink">
                {doctorScore} <span className="text-lg font-normal text-muted">/ 100</span>
              </p>
            </div>
            <Badge tone={openIssues.length === 0 ? 'mint' : 'amber'}>
              {openIssues.length} {m.thingsToFix}
            </Badge>
          </div>
          <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-mint">
            <div
              className="h-full rounded-full bg-primary transition-all duration-500"
              style={{ width: `${doctorScore}%` }}
            />
          </div>
        </Card>

        <div className="space-y-4">
          {openIssues.length === 0 ? (
            <Card className="flex items-center gap-3 bg-success-surface/50">
              <CheckCircle2 className="h-5 w-5 text-teal-text" aria-hidden="true" />
              <p className="text-sm font-semibold text-ink">{m.allClear}</p>
            </Card>
          ) : (
            openIssues.map((issue) => (
              <Card key={issue.id} className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-alert-accent" aria-hidden="true" />
                    <div>
                      <h2 className="font-heading text-lg font-bold text-ink">{issue.title}</h2>
                      <p className="text-sm text-muted">{issue.description}</p>
                    </div>
                  </div>
                </div>
                <div className="rounded-xl bg-page p-3 text-xs text-muted">
                  <span className="font-bold text-ink">{m.whereLabel}: </span>
                  {issue.where}
                </div>
                <p className="text-xs font-medium text-teal-text">{issue.suggestion}</p>
                <div className="flex flex-wrap gap-2 pt-1">
                  <Button size="sm" onClick={() => void resolveDoctorIssue(issue.id)}>
                    {m.fixAction}
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => void resolveDoctorIssue(issue.id)}
                  >
                    {m.notMistake}
                  </Button>
                </div>
              </Card>
            ))
          )}
        </div>

        <Card>
          <p className="text-xs font-bold uppercase tracking-wider text-muted">{m.passingChecks}</p>
          <div className="mt-3 flex items-center gap-3">
            <CheckCircle2 className="h-5 w-5 text-teal-text" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold text-ink">{m.datesValid}</p>
              <p className="text-xs text-muted">{m.datesValidDesc}</p>
            </div>
          </div>
        </Card>
      </PageTransition>
    </AppShell>
  );
}
