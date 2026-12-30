'use client';

import React from 'react';
import { Check, Smartphone } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageProvider';
import { SectionReveal } from '@/components/motion/MotionPrimitives';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { ButtonLink } from '@/components/ui/Button';

export function PricingSection() {
  const { t } = useLanguage();

  return (
    <section id="pricing" className="border-b border-card-border bg-page py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionReveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-teal-text">
            {t.pricing.eyebrow}
          </p>
          <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {t.pricing.title}
          </h2>
          <p className="mt-3 text-base text-muted">{t.pricing.subtitle}</p>
        </SectionReveal>

        <div className="mx-auto mt-12 grid max-w-4xl gap-6 md:grid-cols-2">
          {/* Free Plan */}
          <SectionReveal>
            <Card className="flex h-full flex-col justify-between">
              <div>
                <h3 className="font-heading text-xl font-bold text-ink">
                  {t.pricing.freePlan.name}
                </h3>
                <p className="mt-3 font-heading text-4xl font-bold text-ink">
                  {t.pricing.freePlan.price}
                </p>
                <p className="mt-2 text-sm text-muted">{t.pricing.freePlan.description}</p>
                <ul className="mt-6 space-y-3">
                  {t.pricing.freePlan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm text-ink">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal-text" aria-hidden="true" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-8">
                <ButtonLink href="/app" variant="outline" className="w-full">
                  {t.pricing.freePlan.cta}
                </ButtonLink>
              </div>
            </Card>
          </SectionReveal>

          {/* 30-Day Pass */}
          <SectionReveal delay={0.08}>
            <Card className="flex h-full flex-col justify-between border-2 border-primary">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-heading text-xl font-bold text-ink">
                    {t.pricing.passPlan.name}
                  </h3>
                  <Badge tone="amber">{t.pricing.passPlan.badge}</Badge>
                </div>
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="font-heading text-4xl font-bold text-ink">
                    {t.pricing.passPlan.price}
                  </span>
                  <span className="text-sm font-medium text-muted">
                    {t.pricing.passPlan.period}
                  </span>
                </div>
                <p className="mt-2 text-sm text-muted">{t.pricing.passPlan.description}</p>
                <ul className="mt-6 space-y-3">
                  {t.pricing.passPlan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm text-ink">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal-text" aria-hidden="true" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 space-y-3">
                <ButtonLink href="/app/checkout" variant="primary" className="w-full">
                  {t.pricing.passPlan.cta}
                </ButtonLink>
                <div className="flex items-center justify-center gap-1.5 text-xs font-medium text-teal-text">
                  <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.pricing.passPlan.paymentNote}</span>
                </div>
                <p className="text-center text-xs text-muted">
                  {t.pricing.passPlan.comingSoonNote}
                </p>
              </div>
            </Card>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
