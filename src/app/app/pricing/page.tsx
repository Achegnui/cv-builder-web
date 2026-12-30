'use client';

import React from 'react';
import { Check, CheckCircle2, Smartphone } from 'lucide-react';
import { AppShell } from '@/components/app/AppShell';
import { useAppData } from '@/components/app/AppDataProvider';
import { useLanguage } from '@/i18n/LanguageProvider';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { ButtonLink } from '@/components/ui/Button';
import { PageTransition } from '@/components/motion/MotionPrimitives';

export default function AppPricingPage() {
  const { t } = useLanguage();
  const { entitlement } = useAppData();

  return (
    <AppShell>
      <PageTransition className="mx-auto max-w-3xl space-y-6">
        <div>
          <h1 className="font-heading text-2xl font-bold text-ink sm:text-3xl">
            {t.pricing.passPlan.name}
          </h1>
          <p className="mt-1 text-sm text-muted">{t.pricing.passPlan.description}</p>
        </div>

        {entitlement && (
          <Card className="flex flex-wrap items-center justify-between gap-3 border-primary bg-success-surface/40">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="h-6 w-6 text-teal-text" aria-hidden="true" />
              <div>
                <p className="font-heading text-base font-bold text-ink">
                  30-day pass active
                </p>
                <p className="text-xs text-muted">
                  Reference: {entitlement.reference ?? 'CVB-PASS'} · Valid until{' '}
                  {new Date(entitlement.expires_at).toLocaleDateString()}
                </p>
              </div>
            </div>
            <ButtonLink href="/app/cvs" size="sm">
              Export CV
            </ButtonLink>
          </Card>
        )}

        <div className="grid gap-6 md:grid-cols-2">
          <Card className="flex flex-col justify-between">
            <div>
              <h2 className="font-heading text-xl font-bold text-ink">{t.pricing.freePlan.name}</h2>
              <p className="mt-2 font-heading text-3xl font-bold text-ink">
                {t.pricing.freePlan.price}
              </p>
              <p className="mt-1 text-xs text-muted">{t.pricing.freePlan.description}</p>
              <ul className="mt-4 space-y-2">
                {t.pricing.freePlan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-xs text-ink">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-text" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Card>

          <Card className="flex flex-col justify-between border-2 border-primary">
            <div>
              <div className="flex items-center justify-between">
                <h2 className="font-heading text-xl font-bold text-ink">
                  {t.pricing.passPlan.name}
                </h2>
                <Badge tone="amber">1,000 XAF</Badge>
              </div>
              <p className="mt-2 font-heading text-3xl font-bold text-ink">
                {t.pricing.passPlan.price}
              </p>
              <p className="mt-1 text-xs text-muted">{t.pricing.passPlan.period}</p>
              <ul className="mt-4 space-y-2">
                {t.pricing.passPlan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-xs text-ink">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-text" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 space-y-2">
              <ButtonLink href="/app/checkout" className="w-full">
                {t.pricing.passPlan.cta}
              </ButtonLink>
              <p className="flex items-center justify-center gap-1 text-[11px] text-muted">
                <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.pricing.passPlan.paymentNote}</span>
              </p>
            </div>
          </Card>
        </div>
      </PageTransition>
    </AppShell>
  );
}
