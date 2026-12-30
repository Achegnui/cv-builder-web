'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { FileText, Globe2, UserCheck } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageProvider';
import type { RegionId } from '@/data/types';
import { SectionReveal } from '@/components/motion/MotionPrimitives';
import { Badge } from '@/components/ui/Badge';

const REGION_ORDER: RegionId[] = ['us', 'uk', 'german', 'europass', 'academic', 'technical'];

export function FormatSwitcherSection() {
  const { t } = useLanguage();
  const [selected, setSelected] = useState<RegionId>('us');
  const active = t.formatSwitcher.regions[selected];
  const showPhotoSlot = selected === 'german' || selected === 'europass';

  return (
    <section id="formats" className="border-b border-card-border bg-card py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionReveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-teal-text">
            {t.formatSwitcher.eyebrow}
          </p>
          <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {t.formatSwitcher.title}
          </h2>
          <p className="mt-3 text-base text-muted">{t.formatSwitcher.subtitle}</p>
        </SectionReveal>

        {/* Region Tabs */}
        <div
          role="tablist"
          aria-label={t.formatSwitcher.title}
          className="mt-10 flex flex-wrap justify-center gap-2"
        >
          {REGION_ORDER.map((region) => {
            const isSelected = selected === region;
            return (
              <button
                key={region}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setSelected(region)}
                className={`relative rounded-full px-5 py-2.5 text-sm font-semibold transition-colors cursor-pointer ${
                  isSelected ? 'text-white' : 'text-muted hover:text-ink bg-page border border-card-border'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="region-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-primary"
                  />
                )}
                <span className="relative z-10">{t.formatSwitcher.regions[region].label}</span>
              </button>
            );
          })}
        </div>

        {/* Morphing CV Card */}
        <div className="mt-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={selected}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto max-w-4xl rounded-[20px] border border-card-border bg-page p-6 shadow-sm sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-card-border pb-5">
                <div className="flex items-center gap-4">
                  {showPhotoSlot && (
                    <div
                      className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-input-border bg-mint text-teal-text"
                      aria-hidden="true"
                    >
                      <UserCheck className="h-6 w-6" />
                    </div>
                  )}
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-heading text-xl font-bold text-ink">
                        {t.hero.sampleName}
                      </h3>
                      <Badge tone="mint">{active.label}</Badge>
                    </div>
                    <p className="mt-1 text-xs font-medium text-muted">{active.extraHeaderNote}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <Badge tone="neutral">
                    <FileText className="h-3 w-3" aria-hidden="true" />
                    <span>{active.paper}</span>
                  </Badge>
                  <Badge tone="neutral">{active.photoRule}</Badge>
                  <Badge tone="neutral">{active.dobRule}</Badge>
                  <Badge tone="amber">{active.lengthRule}</Badge>
                </div>
              </div>

              <div className="mt-5 grid gap-6 md:grid-cols-12">
                <div className="md:col-span-5">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal-text">
                    <Globe2 className="h-4 w-4" aria-hidden="true" />
                    <span>{active.label}</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{active.summary}</p>
                </div>

                <div className="rounded-[16px] border border-card-border bg-card p-5 md:col-span-7">
                  <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-ink">
                    {active.highlightSectionTitle}
                  </h4>
                  <ul className="mt-3 space-y-2.5 text-sm text-ink">
                    {active.highlightItems.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
