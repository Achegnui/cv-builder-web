'use client';

import React, { Suspense, use, useState } from 'react';
import Link from 'next/link';
import { AlertTriangle, ArrowLeft, Download, Lock } from 'lucide-react';
import { AppShell } from '@/components/app/AppShell';
import { useAppData } from '@/components/app/AppDataProvider';
import { CvLivePreview } from '@/components/app/CvLivePreview';
import { useLanguage } from '@/i18n/LanguageProvider';
import { appMessages } from '@/i18n/appMessages';
import type { FontId, PaperSize, RegionId, SpacingDensity, TemplateId } from '@/data/types';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button, ButtonLink } from '@/components/ui/Button';
import { PageTransition } from '@/components/motion/MotionPrimitives';

const REGIONS: RegionId[] = ['us', 'uk', 'german', 'europass', 'academic', 'technical'];
const TEMPLATES: { id: TemplateId; label: string }[] = [
  { id: 'classic', label: 'Classic' },
  { id: 'modern', label: 'Modern' },
  { id: 'compact', label: 'Compact' },
  { id: 'academic', label: 'Academic' },
];
const FONTS: { id: FontId; label: string; atsSafe: boolean }[] = [
  { id: 'inter', label: 'Inter', atsSafe: true },
  { id: 'arimo', label: 'Arimo (Arial)', atsSafe: true },
  { id: 'gelasio', label: 'Gelasio (Georgia)', atsSafe: true },
  { id: 'lora', label: 'Lora', atsSafe: false },
  { id: 'merriweather', label: 'Merriweather', atsSafe: false },
  { id: 'source-sans-3', label: 'Source Sans 3', atsSafe: false },
  { id: 'playfair-display', label: 'Playfair Display', atsSafe: false },
];
const ACCENTS = ['#0E6B5C', '#0A4F43', '#1E3A5F', '#4A3728'];

function CvEditorInner({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { language } = useLanguage();
  const m = appMessages[language].editor;
  const { cvs, profile, items, entitlement, updateCv } = useAppData();

  const cv = cvs.find((c) => c.id === id);
  const [mobileView, setMobileView] = useState<'edit' | 'preview'>('edit');
  const [activeTab, setActiveTab] = useState<'content' | 'style' | 'export'>('content');
  const [exportMessage, setExportMessage] = useState('');

  if (!cv) {
    return (
      <AppShell>
        <Card className="text-center py-12">
          <p className="text-sm text-muted">CV not found.</p>
          <div className="mt-4">
            <ButtonLink href="/app/cvs" size="sm">
              {m.backToCvs}
            </ButtonLink>
          </div>
        </Card>
      </AppShell>
    );
  }

  const defaults = (profile?.defaults ?? {}) as Record<string, string | undefined>;
  const missingPhone = !defaults.phone;
  const currentStyle = cv.style ?? {
    paperSize: 'Letter' as PaperSize,
    accentColor: '#0E6B5C',
    spacing: 'comfortable' as SpacingDensity,
    blackOnly: false,
  };

  function toggleItemId(
    key: 'experienceIds' | 'educationIds' | 'skillIds' | 'projectIds',
    itemId: string
  ) {
    if (!cv) return;
    const list = cv.content[key];
    const next = list.includes(itemId) ? list.filter((x) => x !== itemId) : [...list, itemId];
    void updateCv(cv.id, { content: { ...cv.content, [key]: next } });
  }

  return (
    <AppShell>
      <PageTransition className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              href="/app/cvs"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-text hover:underline"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>{m.backToCvs}</span>
            </Link>
            <h1 className="font-heading text-xl font-bold text-ink sm:text-2xl">{cv.name}</h1>
          </div>

          {/* Mobile Edit/Preview Switch */}
          <div className="inline-flex rounded-full border border-input-border bg-card p-1 lg:hidden">
            <button
              type="button"
              onClick={() => setMobileView('edit')}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold cursor-pointer ${
                mobileView === 'edit' ? 'bg-primary text-white' : 'text-muted'
              }`}
            >
              {m.editTab}
            </button>
            <button
              type="button"
              onClick={() => setMobileView('preview')}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold cursor-pointer ${
                mobileView === 'preview' ? 'bg-primary text-white' : 'text-muted'
              }`}
            >
              {m.previewTab}
            </button>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Controls Pane */}
          <div className={`lg:col-span-5 ${mobileView === 'preview' ? 'hidden lg:block' : ''}`}>
            <Card className="space-y-5">
              {/* Sub-tabs */}
              <div className="flex flex-wrap gap-2 border-b border-card-border pb-4">
                {(['content', 'style', 'export'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold cursor-pointer ${
                      activeTab === tab
                        ? 'bg-primary text-white'
                        : 'bg-page text-muted hover:text-ink'
                    }`}
                  >
                    {tab === 'content'
                      ? m.sectionFormatContent
                      : tab === 'style'
                        ? m.sectionTemplateStyle
                        : m.sectionExport}
                  </button>
                ))}
              </div>

              {activeTab === 'content' && (
                <div className="space-y-5">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-muted">
                      {m.regionLabel}
                    </label>
                    <div className="mt-2 grid grid-cols-3 gap-2">
                      {REGIONS.map((r) => (
                        <button
                          key={r}
                          type="button"
                          onClick={() =>
                            void updateCv(cv.id, {
                              region_id: r,
                              style: {
                                ...currentStyle,
                                paperSize: r === 'us' ? 'Letter' : 'A4',
                              },
                            })
                          }
                          className={`rounded-xl border px-3 py-2 text-xs font-semibold uppercase cursor-pointer ${
                            cv.region_id === r
                              ? 'border-primary bg-mint text-teal-text'
                              : 'border-card-border bg-page text-muted'
                          }`}
                        >
                          {r}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <p className="text-xs font-bold uppercase tracking-wider text-muted">
                      {m.includeInCv}
                    </p>
                    <label className="flex items-center gap-2.5 text-sm text-ink cursor-pointer">
                      <input
                        type="checkbox"
                        checked={cv.content.summaryIncluded}
                        onChange={(e) =>
                          void updateCv(cv.id, {
                            content: { ...cv.content, summaryIncluded: e.target.checked },
                          })
                        }
                        className="h-4 w-4 accent-[#0E6B5C]"
                      />
                      <span>{m.summaryToggle}</span>
                    </label>

                    {(cv.region_id === 'german' || cv.region_id === 'europass') && (
                      <>
                        <label className="flex items-center gap-2.5 text-sm text-ink cursor-pointer">
                          <input
                            type="checkbox"
                            checked={cv.content.includePhoto}
                            onChange={(e) =>
                              void updateCv(cv.id, {
                                content: { ...cv.content, includePhoto: e.target.checked },
                              })
                            }
                            className="h-4 w-4 accent-[#0E6B5C]"
                          />
                          <span>{m.photoToggle}</span>
                        </label>
                        <label className="flex items-center gap-2.5 text-sm text-ink cursor-pointer">
                          <input
                            type="checkbox"
                            checked={cv.content.includeDob}
                            onChange={(e) =>
                              void updateCv(cv.id, {
                                content: { ...cv.content, includeDob: e.target.checked },
                              })
                            }
                            className="h-4 w-4 accent-[#0E6B5C]"
                          />
                          <span>{m.dobToggle}</span>
                        </label>
                      </>
                    )}

                    <div className="pt-2 space-y-2">
                      {items
                        .filter((i) => i.section === 'experience')
                        .map((exp) => (
                          <label
                            key={exp.id}
                            className="flex items-center gap-2.5 rounded-xl border border-card-border bg-page px-3 py-2 text-xs font-medium text-ink cursor-pointer"
                          >
                            <input
                              type="checkbox"
                              checked={cv.content.experienceIds.includes(exp.id)}
                              onChange={() => toggleItemId('experienceIds', exp.id)}
                              className="h-4 w-4 accent-[#0E6B5C]"
                            />
                            <span>
                              {String(exp.data.title ?? '')} · {String(exp.data.company ?? '')}
                            </span>
                          </label>
                        ))}
                      {items
                        .filter((i) => i.section === 'projects')
                        .map((proj) => (
                          <label
                            key={proj.id}
                            className="flex items-center gap-2.5 rounded-xl border border-card-border bg-page px-3 py-2 text-xs font-medium text-ink cursor-pointer"
                          >
                            <input
                              type="checkbox"
                              checked={cv.content.projectIds.includes(proj.id)}
                              onChange={() => toggleItemId('projectIds', proj.id)}
                              className="h-4 w-4 accent-[#0E6B5C]"
                            />
                            <span>Project: {String(proj.data.name ?? '')}</span>
                          </label>
                        ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'style' && (
                <div className="space-y-5">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-muted">
                      {m.templateLabel}
                    </p>
                    <div className="mt-2 grid grid-cols-2 gap-2">
                      {TEMPLATES.map((tpl) => (
                        <button
                          key={tpl.id}
                          type="button"
                          onClick={() => void updateCv(cv.id, { template_id: tpl.id })}
                          className={`rounded-xl border px-3 py-2.5 text-sm font-semibold cursor-pointer ${
                            cv.template_id === tpl.id
                              ? 'border-primary bg-mint text-teal-text'
                              : 'border-card-border bg-page text-muted'
                          }`}
                        >
                          {tpl.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-muted">
                        {m.paperSize}
                      </p>
                      <div className="mt-2 flex gap-2">
                        {(['A4', 'Letter'] as const).map((sz) => (
                          <button
                            key={sz}
                            type="button"
                            onClick={() =>
                              void updateCv(cv.id, { style: { ...currentStyle, paperSize: sz } })
                            }
                            className={`flex-1 rounded-xl border py-2 text-xs font-semibold cursor-pointer ${
                              currentStyle.paperSize === sz
                                ? 'border-primary bg-mint text-teal-text'
                                : 'border-card-border bg-page text-muted'
                            }`}
                          >
                            {sz}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-muted">
                        {m.spacing}
                      </p>
                      <div className="mt-2 flex gap-2">
                        {(['compact', 'comfortable'] as const).map((sp) => (
                          <button
                            key={sp}
                            type="button"
                            onClick={() =>
                              void updateCv(cv.id, { style: { ...currentStyle, spacing: sp } })
                            }
                            className={`flex-1 rounded-xl border py-2 text-xs font-semibold cursor-pointer ${
                              currentStyle.spacing === sp
                                ? 'border-primary bg-mint text-teal-text'
                                : 'border-card-border bg-page text-muted'
                            }`}
                          >
                            {sp === 'compact' ? m.compact : m.comfortable}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-muted">
                      {m.accentColor}
                    </p>
                    <div className="mt-2 flex items-center gap-3">
                      {ACCENTS.map((hex) => (
                        <button
                          key={hex}
                          type="button"
                          aria-label={`Accent ${hex}`}
                          onClick={() =>
                            void updateCv(cv.id, {
                              style: { ...currentStyle, accentColor: hex, blackOnly: false },
                            })
                          }
                          className={`h-8 w-8 rounded-full border-2 cursor-pointer ${
                            currentStyle.accentColor === hex && !currentStyle.blackOnly
                              ? 'border-ink scale-110'
                              : 'border-transparent'
                          }`}
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-muted">
                      {m.fontLabel}
                    </p>
                    <div className="mt-2 space-y-1.5">
                      {FONTS.map((f) => (
                        <button
                          key={f.id}
                          type="button"
                          onClick={() => void updateCv(cv.id, { font_id: f.id })}
                          className={`flex w-full items-center justify-between rounded-xl border px-3 py-2 text-xs font-semibold cursor-pointer ${
                            cv.font_id === f.id
                              ? 'border-primary bg-mint text-teal-text'
                              : 'border-card-border bg-page text-ink'
                          }`}
                        >
                          <span>{f.label}</span>
                          <Badge tone={f.atsSafe ? 'mint' : 'neutral'}>
                            {f.atsSafe ? 'ATS-safe' : 'Not ATS-safe'}
                          </Badge>
                        </button>
                      ))}
                    </div>
                  </div>

                  <label className="flex items-center justify-between rounded-xl border border-card-border bg-page px-3.5 py-3 cursor-pointer">
                    <div>
                      <p className="text-sm font-semibold text-ink">{m.blackOnly}</p>
                      <p className="text-xs text-muted">{m.blackOnlyDesc}</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={currentStyle.blackOnly}
                      onChange={(e) =>
                        void updateCv(cv.id, {
                          style: { ...currentStyle, blackOnly: e.target.checked },
                        })
                      }
                      className="h-4 w-4 accent-[#0E6B5C]"
                    />
                  </label>
                </div>
              )}

              {activeTab === 'export' && (
                <div className="space-y-4">
                  {missingPhone && (
                    <div className="flex items-start gap-2.5 rounded-xl bg-warning-surface p-3.5 text-xs font-medium text-warning-text">
                      <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{m.placeholderWarning}</span>
                    </div>
                  )}

                  <Button
                    type="button"
                    className="w-full"
                    onClick={() => {
                      setExportMessage(
                        entitlement
                          ? 'PDF export prepared (watermark-free 30-day pass).'
                          : 'Free PDF export prepared (includes watermark).'
                      );
                      if (typeof window !== 'undefined') {
                        window.print();
                      }
                    }}
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>{m.downloadPdf}</span>
                  </Button>

                  <Button type="button" variant="outline" disabled className="w-full">
                    <Lock className="h-4 w-4" aria-hidden="true" />
                    <span>{m.wordComingSoon}</span>
                  </Button>

                  <p className="text-xs text-muted">
                    {entitlement ? m.cleanExportNote : m.watermarkNote}
                  </p>

                  {!entitlement && (
                    <ButtonLink href="/app/checkout" variant="amber" size="sm" className="w-full">
                      Get 30-day pass · 1,000 XAF
                    </ButtonLink>
                  )}

                  {exportMessage && (
                    <p className="rounded-xl bg-success-surface px-3.5 py-2 text-xs font-semibold text-teal-text">
                      {exportMessage}
                    </p>
                  )}
                </div>
              )}
            </Card>
          </div>

          {/* Live Preview Pane */}
          <div className={`lg:col-span-7 ${mobileView === 'edit' ? 'hidden lg:block' : ''}`}>
            <CvLivePreview
              cv={cv}
              profile={profile}
              items={items}
              hasActivePass={Boolean(entitlement)}
            />
          </div>
        </div>
      </PageTransition>
    </AppShell>
  );
}

export default function CvEditorPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<div className="p-8 text-sm text-muted">Loading editor…</div>}>
      <CvEditorInner params={params} />
    </Suspense>
  );
}
