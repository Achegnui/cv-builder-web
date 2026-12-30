'use client';

import React, { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { CheckCircle2 } from 'lucide-react';
import { AuthShell } from '@/components/app/AuthShell';
import { Button, ButtonLink } from '@/components/ui/Button';
import { useLanguage } from '@/i18n/LanguageProvider';
import { appMessages } from '@/i18n/appMessages';
import { mockRepositories } from '@/data/mock';

function VerifyEmailInner() {
  const searchParams = useSearchParams();
  const email = searchParams.get('email') || 'alex@example.com';
  const { language } = useLanguage();
  const m = appMessages[language].auth;

  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState(false);
  const [cooldown, setCooldown] = useState(45);

  useEffect(() => {
    if (cooldown <= 0) return;
    const id = setInterval(() => setCooldown((c) => Math.max(0, c - 1)), 1000);
    return () => clearInterval(id);
  }, [cooldown]);

  async function handleVerify(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    const ok = await mockRepositories.auth.verifyEmailCode(email, code);
    if (!ok) {
      setError(m.wrongCode);
      return;
    }
    setConfirmed(true);
  }

  if (confirmed) {
    return (
      <div className="text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-success-surface text-teal-text">
          <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
        </div>
        <h1 className="mt-4 font-heading text-2xl font-bold text-ink">{m.emailConfirmedTitle}</h1>
        <p className="mt-2 text-sm text-muted">{m.emailConfirmedBody}</p>
        <div className="mt-6">
          <ButtonLink href="/app" className="w-full">
            {m.continueToApp}
          </ButtonLink>
        </div>
      </div>
    );
  }

  return (
    <>
      <h1 className="font-heading text-2xl font-bold text-ink">{m.verifyTitle}</h1>
      <p className="mt-2 text-sm text-muted">
        {m.verifySubtitle} <span className="font-semibold text-ink">{email}</span>
      </p>
      <p className="mt-1 text-xs text-muted">{m.demoHint}</p>

      <form onSubmit={handleVerify} className="mt-6 space-y-4">
        <div>
          <label htmlFor="verify-code" className="block text-xs font-bold uppercase tracking-wider text-muted">
            {m.codeLabel}
          </label>
          <input
            id="verify-code"
            type="text"
            inputMode="numeric"
            maxLength={6}
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
            placeholder="482913"
            className="mt-1.5 w-full rounded-[14px] border border-input-border bg-page px-4 py-3 text-center font-heading text-2xl font-bold tracking-[0.4em] text-ink"
          />
        </div>

        {error && (
          <p role="alert" className="rounded-xl bg-alert-surface px-3.5 py-2.5 text-xs font-semibold text-alert-text">
            {error}
          </p>
        )}

        <Button type="submit" className="w-full">
          {m.verifyCta}
        </Button>
      </form>

      <div className="mt-6 flex flex-col items-center gap-2 text-xs text-muted">
        {cooldown > 0 ? (
          <span>
            {m.resendIn} {cooldown}s
          </span>
        ) : (
          <button
            type="button"
            onClick={() => setCooldown(45)}
            className="font-semibold text-teal-text hover:underline cursor-pointer"
          >
            {m.resendNow}
          </button>
        )}
        <Link href="/app/signup" className="hover:text-ink">
          {m.logInLink}
        </Link>
      </div>
    </>
  );
}

export default function VerifyEmailPage() {
  return (
    <AuthShell>
      <Suspense fallback={<div className="py-8 text-center text-sm text-muted">Loading…</div>}>
        <VerifyEmailInner />
      </Suspense>
    </AuthShell>
  );
}
