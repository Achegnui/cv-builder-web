'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, ShieldCheck, Smartphone, Sparkles } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageProvider';
import { ButtonLink } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

export function HeroSection() {
  const { t } = useLanguage();
  const [assembled, setAssembled] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setAssembled(true), 250);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative overflow-hidden border-b border-card-border bg-page py-14 sm:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
          >
            <Badge tone="mint" className="mb-5">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.hero.badge}</span>
            </Badge>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="font-heading text-4xl font-bold leading-[1.1] tracking-tight text-ink sm:text-5xl lg:text-[52px]"
          >
            {t.hero.title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
          >
            {t.hero.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.18 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <ButtonLink href="/app" size="lg" variant="primary">
              <span>{t.hero.primaryCta}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="#android-app" size="lg" variant="outline">
              <Smartphone className="h-4 w-4 text-teal-text" aria-hidden="true" />
              <span>{t.hero.secondaryCta}</span>
            </ButtonLink>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.25 }}
            className="mt-4 text-xs font-medium text-muted sm:text-sm"
          >
            {t.hero.trustNote}
          </motion.p>
        </div>

        {/* Animated Profile -> Assembled CV Card */}
        <div className="lg:col-span-6">
          <div className="relative rounded-[20px] border border-card-border bg-mint/50 p-4 sm:p-6">
            {/* Source Profile Chips */}
            <div className="mb-4 flex items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-teal-text">
                {t.hero.profileCardLabel}
              </span>
              <button
                type="button"
                onClick={() => {
                  setAssembled(false);
                  setTimeout(() => setAssembled(true), 120);
                }}
                className="inline-flex items-center gap-1 rounded-full border border-input-border bg-card px-3 py-1 text-xs font-semibold text-ink hover:bg-mint/70 cursor-pointer"
              >
                <Sparkles className="h-3 w-3 text-teal-text" aria-hidden="true" />
                <span>Replay</span>
              </button>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2">
              <motion.div
                initial={{ opacity: 0, x: -16 }}
                animate={assembled ? { opacity: 1, x: 0 } : { opacity: 0.3, x: -12 }}
                transition={{ duration: 0.4, delay: 0.05 }}
                className="rounded-[14px] border border-card-border bg-card px-3.5 py-2.5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-ink">{t.hero.sampleFact1}</span>
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-text" aria-hidden="true" />
                </div>
                <span className="mt-1 inline-block text-[11px] font-medium text-teal-text">
                  {t.hero.vaultBadge}
                </span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 16 }}
                animate={assembled ? { opacity: 1, x: 0 } : { opacity: 0.3, x: 12 }}
                transition={{ duration: 0.4, delay: 0.14 }}
                className="rounded-[14px] border border-card-border bg-card px-3.5 py-2.5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-ink">{t.hero.sampleFact2}</span>
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-text" aria-hidden="true" />
                </div>
                <span className="mt-1 inline-block text-[11px] font-medium text-teal-text">
                  {t.hero.vaultBadge}
                </span>
              </motion.div>
            </div>

            {/* Assembled CV Sheet */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={
                assembled
                  ? { opacity: 1, y: 0, scale: 1 }
                  : { opacity: 0.4, y: 14, scale: 0.98 }
              }
              transition={{ duration: 0.5, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 rounded-[20px] border border-card-border bg-card p-5 shadow-sm sm:p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-2 border-b border-card-border pb-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-teal-text">
                    {t.hero.assembledCvLabel}
                  </p>
                  <h2 className="mt-1 font-heading text-xl font-bold text-ink">
                    {t.hero.sampleName}
                  </h2>
                  <p className="text-sm font-medium text-muted">
                    {t.hero.sampleRole} · {t.hero.sampleLocation}
                  </p>
                </div>
                <Badge tone="amber">US · Letter</Badge>
              </div>

              <div className="mt-4 space-y-2.5">
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={assembled ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                  transition={{ duration: 0.35, delay: 0.34 }}
                  className="flex items-start gap-2 text-sm text-ink"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  <span>{t.hero.sampleFact1}</span>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={assembled ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                  transition={{ duration: 0.35, delay: 0.42 }}
                  className="flex items-start gap-2 text-sm text-ink"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  <span>{t.hero.sampleFact2}</span>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={assembled ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 0.35, delay: 0.5 }}
                className="mt-5 flex flex-wrap gap-2 border-t border-card-border pt-4"
              >
                {t.hero.sampleSkills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full bg-mint px-3 py-1 text-xs font-semibold text-teal-text"
                  >
                    {skill}
                  </span>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
