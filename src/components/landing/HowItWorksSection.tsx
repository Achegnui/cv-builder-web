'use client';

import React from 'react';
import Image from 'next/image';
import { ShieldCheck, Stack, FileArrowDown } from '@phosphor-icons/react';
import { useLanguage } from '@/i18n/LanguageProvider';
import { SectionReveal } from '@/components/motion/MotionPrimitives';
import { Card } from '@/components/ui/Card';

const stepIcons = [ShieldCheck, Stack, FileArrowDown];

export function HowItWorksSection() {
  const { t } = useLanguage();

  return (
    <section className="border-b border-card-border bg-page py-20 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionReveal className="max-w-3xl text-left">
          <p className="text-xs font-bold uppercase tracking-widest text-teal-text">
            {t.howItWorks.eyebrow}
          </p>
          <h2 className="mt-2 font-heading text-4xl sm:text-5xl font-extrabold tracking-tight text-ink">
            {t.howItWorks.title}
          </h2>
          <p className="mt-4 text-lg text-muted">{t.howItWorks.subtitle}</p>
        </SectionReveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-12 items-center">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-[24px] border border-card-border bg-mint/30 p-2 shadow-sm">
              <Image
                src="/images/new/african graduate 2.jpg"
                alt="Ambe Tamukum career workflow"
                width={800}
                height={1000}
                className="h-auto w-full rounded-[20px] object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 grid gap-6">
            {t.howItWorks.steps.map((item, idx) => {
              const Icon = stepIcons[idx % stepIcons.length];
              return (
                <SectionReveal key={item.step} delay={idx * 0.08}>
                  <Card className="h-full p-6">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-mint text-teal-text">
                        <Icon className="h-6 w-6" weight="fill" aria-hidden="true" />
                      </span>
                      <span className="font-heading text-2xl font-bold text-teal-text/40">
                        {item.step}
                      </span>
                    </div>
                    <h3 className="mt-4 font-heading text-xl font-bold text-ink">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted font-medium">{item.description}</p>
                  </Card>
                </SectionReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
