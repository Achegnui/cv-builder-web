'use client';

import React from 'react';
import Image from 'next/image';
import { Briefcase, FileText, ShieldCheck, Stethoscope } from '@phosphor-icons/react';
import { useLanguage } from '@/i18n/LanguageProvider';
import { SectionReveal } from '@/components/motion/MotionPrimitives';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

const featureIcons: Record<string, React.ComponentType<any>> = {
  vault: ShieldCheck,
  doctor: Stethoscope,
  'job-match': Briefcase,
  templates: FileText,
};

export function FeaturesSection() {
  const { t } = useLanguage();

  return (
    <section id="features" className="border-b border-card-border bg-card py-20 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <SectionReveal className="lg:col-span-6 text-left">
            <p className="text-xs font-bold uppercase tracking-widest text-teal-text">
              {t.features.eyebrow}
            </p>
            <h2 className="mt-2 font-heading text-4xl sm:text-5xl font-extrabold tracking-tight text-ink">
              {t.features.title}
            </h2>
            <p className="mt-4 text-lg text-muted">{t.features.subtitle}</p>
          </SectionReveal>

          <SectionReveal delay={0.1} className="lg:col-span-6">
            <div className="overflow-hidden rounded-[24px] border border-card-border bg-mint/30 p-2 shadow-sm">
              <Image
                src="/images/new/cv 1.jpg"
                alt="Ambe Tamukum verified CV and Evidence Vault showcase"
                width={1200}
                height={675}
                className="h-auto w-full rounded-[20px] object-cover"
              />
            </div>
          </SectionReveal>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {t.features.items.map((item, idx) => {
            const Icon = featureIcons[item.id] ?? ShieldCheck;
            return (
              <SectionReveal key={item.id} delay={idx * 0.06}>
                <Card className="h-full bg-page p-8">
                  <div className="flex items-center justify-between gap-3">
                    <Badge tone="mint">{item.badge}</Badge>
                    <Icon className="h-6 w-6 text-teal-text" weight="fill" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-heading text-2xl font-bold text-ink">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted font-medium">{item.description}</p>
                  <p className="mt-6 border-t border-card-border pt-4 text-xs font-bold text-teal-text">
                    {item.detail}
                  </p>
                </Card>
              </SectionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
