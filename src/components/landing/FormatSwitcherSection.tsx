'use client';

'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import { FileText, Globe, UserCheck } from '@phosphor-icons/react';
import { useLanguage } from '@/i18n/LanguageProvider';
import type { RegionId } from '@/data/types';
import { SectionReveal } from '@/components/motion/MotionPrimitives';
import { Badge } from '@/components/ui/Badge';

const REGIONS: RegionId[] = ['us', 'uk', 'german', 'europass', 'academic', 'technical'];

export function FormatSwitcherSection() {
  const { t } = useLanguage();
  const [selected, setSelected] = useState<RegionId>('us');
  const active = t.formatSwitcher.regions[selected];

  return (
    <section id="formats" className="border-b border-card-border bg-card py-20 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionReveal className="max-w-3xl text-left">
          <p className="text-xs font-bold uppercase tracking-widest text-teal-text">{t.formatSwitcher.eyebrow}</p>
          <h2 className="mt-2 font-heading text-4xl sm:text-5xl font-extrabold tracking-tight text-ink">{t.formatSwitcher.title}</h2>
          <p className="mt-4 text-lg text-muted">{t.formatSwitcher.subtitle}</p>
        </SectionReveal>

        <div className="mt-12 flex flex-wrap gap-2.5">
          {REGIONS.map((region) => {
            const isSel = selected === region;
            return (
              <button
                key={region}
                type="button"
                onClick={() => setSelected(region)}
                className={`relative rounded-full px-6 py-3 text-sm font-semibold transition-colors cursor-pointer ${
                  isSel ? 'text-white' : 'text-muted hover:text-ink bg-page border border-card-border'
                }`}
              >
                {isSel && <motion.span layoutId="region-pill" className="absolute inset-0 rounded-full bg-primary" />}
                <span className="relative z-10">{t.formatSwitcher.regions[region].label}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 items-center">
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={selected}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="rounded-[24px] border border-card-border bg-page p-8 shadow-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-card-border pb-6">
                  <div>
                    <h3 className="font-heading text-2xl font-bold text-ink">{t.hero.sampleName}</h3>
                    <p className="mt-1 text-xs font-semibold text-muted">{active.extraHeaderNote}</p>
                  </div>
                  <div className="flex gap-2">
                    <Badge tone="neutral"><FileText className="h-3.5 w-3.5" weight="fill" /><span>{active.paper}</span></Badge>
                    <Badge tone="amber">{active.lengthRule}</Badge>
                  </div>
                </div>

                <div className="mt-6 grid gap-8 md:grid-cols-12">
                  <div className="md:col-span-5">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal-text">
                      <Globe className="h-4 w-4" weight="fill" />
                      <span>{active.label}</span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{active.summary}</p>
                  </div>

                  <div className="rounded-[18px] border border-card-border bg-card p-6 md:col-span-7">
                    <h4 className="font-heading text-xs font-bold uppercase tracking-wider text-ink">{active.highlightSectionTitle}</h4>
                    <ul className="mt-4 space-y-3 text-sm text-ink font-medium">
                      {active.highlightItems.map((item) => (
                        <li key={item} className="flex items-start gap-3">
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

          <div className="lg:col-span-4">
            <div className="overflow-hidden rounded-[24px] border border-card-border bg-mint/30 p-2 shadow-sm">
              <Image src="/images/new/cv 2.jpg" alt="Sample CV" width={800} height={1000} className="h-auto w-full rounded-[20px] object-cover" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
