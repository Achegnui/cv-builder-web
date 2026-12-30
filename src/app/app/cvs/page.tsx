'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Copy, FilePlus2, FileText, Trash2, X } from 'lucide-react';
import { AppShell } from '@/components/app/AppShell';
import { useAppData } from '@/components/app/AppDataProvider';
import { useLanguage } from '@/i18n/LanguageProvider';
import { appMessages } from '@/i18n/appMessages';
import type { RegionId } from '@/data/types';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button, ButtonLink } from '@/components/ui/Button';
import { PageTransition, Skeleton } from '@/components/motion/MotionPrimitives';

const REGIONS: { id: RegionId; label: string; rule: string }[] = [
  { id: 'us', label: 'US', rule: '1 page, no photo, no date of birth, Letter paper.' },
  { id: 'uk', label: 'UK', rule: '2 pages max, no photo, no DOB, A4 paper.' },
  { id: 'german', label: 'German', rule: 'Tabular Lebenslauf, photo optional, A4 paper.' },
  { id: 'europass', label: 'Europass', rule: 'Standardized EU grid, CEFR languages, A4 paper.' },
  { id: 'academic', label: 'Academic', rule: 'Publications, grants, mentoring, full CV.' },
  { id: 'technical', label: 'Technical', rule: 'Grouped stack, project links, verified metrics.' },
];

export default function MyCvsPage() {
  const router = useRouter();
  const { language } = useLanguage();
  const m = appMessages[language].cvs;
  const { loading, cvs, doctorIssues, createCv, duplicateCv, deleteCv } = useAppData();

  const [modalOpen, setModalOpen] = useState(false);
  const [newName, setNewName] = useState('');
  const [newRegion, setNewRegion] = useState<RegionId>('us');

  const openIssueCount = doctorIssues.filter((i) => !i.resolved).length;

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    const created = await createCv(newName.trim() || 'Untitled CV', newRegion, 'classic');
    setModalOpen(false);
    setNewName('');
    router.push(`/app/cvs/${created.id}`);
  }

  return (
    <AppShell>
      <PageTransition className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="font-heading text-2xl font-bold text-ink sm:text-3xl">{m.title}</h1>
          <Button size="sm" onClick={() => setModalOpen(true)}>
            <FilePlus2 className="h-4 w-4" aria-hidden="true" />
            <span>{m.newCv}</span>
          </Button>
        </div>

        {loading ? (
          <div className="grid gap-4 md:grid-cols-2">
            <Skeleton className="h-40" />
            <Skeleton className="h-40" />
          </div>
        ) : cvs.length === 0 ? (
          <Card className="text-center py-12">
            <p className="text-sm text-muted">{m.emptyState}</p>
          </Card>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {cvs.map((cv) => (
              <Card key={cv.id} className="flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-mint text-teal-text">
                        <FileText className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <Link
                          href={`/app/cvs/${cv.id}`}
                          className="font-heading text-lg font-bold text-ink hover:text-teal-text"
                        >
                          {cv.name}
                        </Link>
                        <p className="text-xs text-muted uppercase">
                          {cv.region_id ?? 'us'} · {cv.template_id ?? 'classic'}
                        </p>
                      </div>
                    </div>
                    <Badge tone={openIssueCount === 0 ? 'mint' : 'amber'}>
                      {openIssueCount === 0 ? m.healthy : `${openIssueCount} ${m.issuesCount}`}
                    </Badge>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-card-border pt-4">
                  <ButtonLink href={`/app/cvs/${cv.id}`} size="sm" variant="primary">
                    {m.openEditor}
                  </ButtonLink>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => duplicateCv(cv.id)}
                      aria-label={`${m.duplicate} ${cv.name}`}
                      className="inline-flex items-center gap-1 rounded-full border border-input-border px-3 py-1.5 text-xs font-semibold text-ink hover:bg-mint/60 cursor-pointer"
                    >
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{m.duplicate}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteCv(cv.id)}
                      aria-label={`${m.delete} ${cv.name}`}
                      className="inline-flex items-center gap-1 rounded-full border border-input-border px-3 py-1.5 text-xs font-semibold text-alert-accent hover:bg-alert-surface cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* New CV Modal */}
        {modalOpen && (
          <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          >
            <Card className="w-full max-w-lg">
              <div className="flex items-center justify-between">
                <h2 className="font-heading text-xl font-bold text-ink">{m.pickFormat}</h2>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  aria-label="Close"
                  className="rounded-full p-1 text-muted hover:text-ink cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <p className="mt-1 text-sm text-muted">{m.formatSubtitle}</p>

              <form onSubmit={handleCreate} className="mt-5 space-y-4">
                <div>
                  <label htmlFor="cv-name" className="block text-sm font-medium text-ink">
                    {m.cvNameLabel}
                  </label>
                  <input
                    id="cv-name"
                    type="text"
                    required
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder={m.cvNamePlaceholder}
                    className="mt-1.5 w-full rounded-[14px] border border-input-border bg-page px-4 py-2.5 text-sm text-ink"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                  {REGIONS.map((r) => (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => setNewRegion(r.id)}
                      className={`rounded-[14px] border p-3 text-left transition-colors cursor-pointer ${
                        newRegion === r.id
                          ? 'border-primary bg-mint text-ink'
                          : 'border-card-border bg-page text-muted hover:text-ink'
                      }`}
                    >
                      <p className="font-heading text-sm font-bold">{r.label}</p>
                    </button>
                  ))}
                </div>

                <p className="rounded-xl bg-mint/60 px-3.5 py-2.5 text-xs font-medium text-teal-text">
                  {REGIONS.find((r) => r.id === newRegion)?.rule}
                </p>

                <div className="flex justify-end gap-2 pt-2">
                  <Button type="button" variant="outline" size="sm" onClick={() => setModalOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" size="sm">
                    {m.createCta}
                  </Button>
                </div>
              </form>
            </Card>
          </div>
        )}
      </PageTransition>
    </AppShell>
  );
}
