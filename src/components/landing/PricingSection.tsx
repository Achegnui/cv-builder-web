'use client';

import React from 'react';
import Image from 'next/image';
import { CheckCircle, DeviceMobile } from '@phosphor-icons/react';
import { useLanguage } from '@/i18n/LanguageProvider';
import { SectionReveal } from '@/components/motion/MotionPrimitives';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

export function PricingSection() {
  const { t } = useLanguage();

  return (
    <section id="pricing" className="bg-page py-20 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionReveal className="max-w-3xl text-left">
          <p className="text-xs font-bold uppercase tracking-widest text-teal-text">
            {t.pricing.eyebrow}
          </p>
          <h2 className="mt-2 font-heading text-4xl sm:text-5xl font-extrabold tracking-tight text-ink">
            {t.pricing.title}
          </h2>
          <p className="mt-4 text-lg text-muted">{t.pricing.subtitle}</p>
        </SectionReveal>

        <div className="mt-14 grid max-w-5xl gap-8 md:grid-cols-2">
          {/* Free Plan */}
          <SectionReveal>
            <Card className="flex h-full flex-col justify-between p-8">
              <div>
                <h3 className="font-heading text-2xl font-bold text-ink">
                  {t.pricing.freePlan.name}
                </h3>
                <p className="mt-4 font-heading text-4xl font-extrabold text-ink">
                  {t.pricing.freePlan.price}
                </p>
                <p className="mt-3 text-sm text-muted">{t.pricing.freePlan.description}</p>
                <ul className="mt-8 space-y-4">
                  {t.pricing.freePlan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-3 text-sm text-ink font-medium">
                      <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-teal-text" weight="fill" aria-hidden="true" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          </SectionReveal>

          {/* 30-Day Pass */}
          <SectionReveal delay={0.08}>
            <Card className="flex h-full flex-col justify-between border-2 border-primary p-8 bg-mint/10">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-heading text-2xl font-bold text-ink">
                    {t.pricing.passPlan.name}
                  </h3>
                  <Badge tone="amber">{t.pricing.passPlan.badge}</Badge>
                </div>
                <div className="mt-4 flex items-baseline gap-2">
                  <span className="font-heading text-4xl font-extrabold text-ink">
                    {t.pricing.passPlan.price}
                  </span>
                  <span className="text-sm font-semibold text-muted">
                    {t.pricing.passPlan.period}
                  </span>
                </div>
                <p className="mt-2 text-sm font-semibold text-teal-text">{t.pricing.passPlan.altPrice}</p>
                <p className="mt-3 text-sm text-muted">{t.pricing.passPlan.description}</p>
                <ul className="mt-8 space-y-4">
                  {t.pricing.passPlan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-3 text-sm text-ink font-medium">
                      <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-teal-text" weight="fill" aria-hidden="true" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-10 space-y-4 pt-6">
                {/* MTN MoMo & Orange Money Logos (files exist in public/logos) */}
                <div className="flex items-center gap-4">
                  <div className="relative h-9 w-16 overflow-hidden rounded-md border border-card-border bg-white shadow-xs">
                    <Image
                      src="/logos/mtn-momo.png"
                      alt="MTN MoMo"
                      fill
                      className="object-contain p-1"
                    />
                  </div>
                  <div className="relative h-9 w-16 overflow-hidden rounded-md border border-card-border bg-white shadow-xs">
                    <Image
                      src="/logos/orange-money.png"
                      alt="Orange Money"
                      fill
                      className="object-contain p-1"
                    />
                  </div>
                  <span className="text-xs font-semibold text-teal-text">{t.pricing.passPlan.paymentNote}</span>
                </div>
                <p className="text-xs text-muted font-medium">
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
