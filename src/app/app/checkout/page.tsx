'use client';

import React, { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, Lock, Loader2, Smartphone } from 'lucide-react';
import { AppShell } from '@/components/app/AppShell';
import { useAppData } from '@/components/app/AppDataProvider';
import { useLanguage } from '@/i18n/LanguageProvider';
import { appMessages } from '@/i18n/appMessages';
import type { PaymentProvider, PaymentRow } from '@/data/types';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button, ButtonLink } from '@/components/ui/Button';
import { PageTransition } from '@/components/motion/MotionPrimitives';

type CheckoutStep = 'form' | 'waiting' | 'receipt' | 'failed';

export default function CheckoutPage() {
  const { language } = useLanguage();
  const m = appMessages[language].checkout;
  const { startCheckout, completeCheckout } = useAppData();

  const [step, setStep] = useState<CheckoutStep>('form');
  const [provider, setProvider] = useState<PaymentProvider>('mtn_momo');
  const [phone, setPhone] = useState('670004567');
  const [payment, setPayment] = useState<PaymentRow | null>(null);

  useEffect(() => {
    if (step !== 'waiting' || !payment) return;
    const timer = setTimeout(async () => {
      const done = await completeCheckout(payment.id);
      setPayment(done);
      setStep('receipt');
    }, 2800);
    return () => clearTimeout(timer);
  }, [step, payment, completeCheckout]);

  async function handlePay(e: React.FormEvent) {
    e.preventDefault();
    const created = await startCheckout(provider, phone);
    setPayment(created);
    setStep('waiting');
  }

  return (
    <AppShell>
      <PageTransition className="mx-auto max-w-lg">
        {step === 'form' && (
          <Card className="space-y-5">
            <div>
              <Badge tone="amber">1,000 XAF</Badge>
              <h1 className="mt-3 font-heading text-2xl font-bold text-ink">{m.checkoutTitle}</h1>
              <p className="mt-1 text-sm text-muted">{m.passSummary}</p>
            </div>

            <form onSubmit={handlePay} className="space-y-4">
              <div className="space-y-2">
                <label className="flex items-center justify-between rounded-[14px] border border-primary bg-mint/40 p-3.5 cursor-pointer">
                  <div className="flex items-center gap-2.5">
                    <Smartphone className="h-4 w-4 text-teal-text" />
                    <span className="text-sm font-semibold text-ink">{m.mobileMoney}</span>
                  </div>
                  <input type="radio" checked readOnly className="accent-[#0E6B5C]" />
                </label>

                <div className="flex items-center justify-between rounded-[14px] border border-card-border bg-page p-3.5 opacity-60">
                  <div className="flex items-center gap-2.5">
                    <Lock className="h-4 w-4 text-muted" />
                    <span className="text-sm font-medium text-muted">{m.cardComingSoon}</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setProvider('mtn_momo')}
                  className={`rounded-xl border py-2.5 text-xs font-semibold cursor-pointer ${
                    provider === 'mtn_momo'
                      ? 'border-primary bg-mint text-teal-text'
                      : 'border-card-border bg-page text-muted'
                  }`}
                >
                  MTN MoMo
                </button>
                <button
                  type="button"
                  onClick={() => setProvider('orange_money')}
                  className={`rounded-xl border py-2.5 text-xs font-semibold cursor-pointer ${
                    provider === 'orange_money'
                      ? 'border-primary bg-mint text-teal-text'
                      : 'border-card-border bg-page text-muted'
                  }`}
                >
                  Orange Money
                </button>
              </div>

              <div>
                <label htmlFor="momo-phone" className="block text-xs font-semibold text-muted">
                  {m.phoneLabel}
                </label>
                <input
                  id="momo-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="670 00 45 67"
                  className="mt-1.5 w-full rounded-[14px] border border-input-border bg-page px-4 py-3 text-sm text-ink"
                />
                <p className="mt-1.5 text-xs text-muted">{m.phoneHint}</p>
              </div>

              <Button type="submit" className="w-full">
                {m.payNow}
              </Button>
            </form>
          </Card>
        )}

        {step === 'waiting' && (
          <Card className="space-y-5 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-mint text-teal-text">
              <Loader2 className="h-7 w-7 animate-spin" aria-hidden="true" />
            </div>
            <div>
              <h1 className="font-heading text-2xl font-bold text-ink">{m.waitingTitle}</h1>
              <p className="mt-2 text-sm text-muted">
                {m.waitingSubtitle}{' '}
                <span className="font-bold text-ink">{payment?.phone_last4 ?? '4567'}</span>.
              </p>
            </div>

            <ol className="space-y-2 rounded-[16px] bg-page p-4 text-left text-sm text-ink">
              <li>1. {m.step1}</li>
              <li>2. {m.step2}</li>
              <li>3. {m.step3}</li>
            </ol>

            <p className="text-xs font-medium text-teal-text">{m.waitingNote}</p>

            <div className="flex flex-wrap justify-center gap-2 pt-2">
              <Button size="sm" variant="outline" onClick={() => setStep('failed')}>
                {m.simulateFail}
              </Button>
              <Button size="sm" variant="ghost" onClick={() => setStep('form')}>
                {m.cancel}
              </Button>
            </div>
          </Card>
        )}

        {step === 'failed' && (
          <Card className="space-y-4 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-alert-surface text-alert-accent">
              <AlertCircle className="h-7 w-7" aria-hidden="true" />
            </div>
            <h1 className="font-heading text-2xl font-bold text-ink">{m.failedTitle}</h1>
            <p className="text-sm text-muted">{m.failedBody}</p>
            <p className="rounded-xl bg-page px-3 py-2 text-xs font-mono text-ink">
              Reference: {payment?.reference ?? 'CVB-PASS-0000'}
            </p>
            <div className="flex justify-center gap-3">
              <Button size="sm" onClick={() => setStep('form')}>
                {m.tryAgain}
              </Button>
            </div>
          </Card>
        )}

        {step === 'receipt' && (
          <Card className="space-y-5 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-success-surface text-teal-text">
              <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
            </div>
            <div>
              <h1 className="font-heading text-2xl font-bold text-ink">{m.receiptTitle}</h1>
              <p className="mt-1 text-sm text-muted">{m.receiptSubtitle}</p>
            </div>

            <div className="rounded-[16px] border border-card-border bg-page p-4 text-left text-xs space-y-1.5">
              <div className="flex justify-between">
                <span className="text-muted">Plan</span>
                <span className="font-bold text-ink">30-day pass (1,000 XAF)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Reference</span>
                <span className="font-mono font-bold text-ink">
                  {payment?.reference ?? 'CVB-PASS-8421'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Phone</span>
                <span className="font-bold text-ink">•••• {payment?.phone_last4 ?? '4567'}</span>
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-3">
              <ButtonLink href="/app/cvs">{m.goToCvs}</ButtonLink>
              <ButtonLink href="/app" variant="outline">
                {m.backToHome}
              </ButtonLink>
            </div>
          </Card>
        )}
      </PageTransition>
    </AppShell>
  );
}
