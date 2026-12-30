'use client';

import React from 'react';
import { FileDown, Layers, ShieldCheck } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageProvider';
import { SectionReveal } from '@/components/motion/MotionPrimitives';
import { Card } from '@/components/ui/Card';

const stepIcons = [ShieldCheck, Layers, FileDown];

export function HowItWorksSection() {
  const { t } = useLanguage();

  return (
    <section className="border-b border-card-border bg-page py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionReveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-teal-text">
            {t.howItWorks.eyebrow}
          </p>
          <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {t.howItWorks.title}
          </h2>
          <p className="mt-3 text-base text-muted">{t.howItWorks.subtitle}</p>
        </SectionReveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {t.howItWorks.steps.map((item, idx) => {
            const Icon = stepIcons[idx % stepIcons.length];
            return (
              <SectionReveal key={item.step} delay={idx * 0.08}>
                <Card className="h-full">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-mint text-teal-text">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-heading text-2xl font-bold text-teal-text/40">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="mt-5 font-heading text-lg font-bold text-ink">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
                </Card>
              </SectionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
