'use client';

import React from 'react';
import Image from 'next/image';
import { Briefcase, FileType, ShieldCheck, Stethoscope } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageProvider';
import { SectionReveal } from '@/components/motion/MotionPrimitives';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

const featureIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  vault: ShieldCheck,
  doctor: Stethoscope,
  'job-match': Briefcase,
  templates: FileType,
};

export function FeaturesSection() {
  const { t } = useLanguage();

  return (
    <section id="features" className="border-b border-card-border bg-card py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <SectionReveal className="lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-widest text-teal-text">
              {t.features.eyebrow}
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              {t.features.title}
            </h2>
            <p className="mt-3 text-base text-muted">{t.features.subtitle}</p>
          </SectionReveal>

          <SectionReveal delay={0.1} className="lg:col-span-6">
            <div className="overflow-hidden rounded-[20px] border border-card-border bg-mint/40">
              <Image
                src="/images/cv-craft-hero.jpg"
                alt="Editorial illustration of designing and assembling verified CV cards"
                width={1200}
                height={675}
                className="h-auto w-full object-cover"
              />
            </div>
          </SectionReveal>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {t.features.items.map((item, idx) => {
            const Icon = featureIcons[item.id] ?? ShieldCheck;
            return (
              <SectionReveal key={item.id} delay={idx * 0.06}>
                <Card className="h-full bg-page">
                  <div className="flex items-center justify-between gap-3">
                    <Badge tone="mint">{item.badge}</Badge>
                    <Icon className="h-5 w-5 text-teal-text" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-heading text-xl font-bold text-ink">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
                  <p className="mt-4 border-t border-card-border pt-3 text-xs font-semibold text-teal-text">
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
