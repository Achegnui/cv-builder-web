'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';
import { AuthShell } from '@/components/app/AuthShell';
import { Button, ButtonLink } from '@/components/ui/Button';
import { useLanguage } from '@/i18n/LanguageProvider';
import { appMessages } from '@/i18n/appMessages';
import { mockRepositories } from '@/data/mock';

type ResetStep = 'email' | 'code' | 'newPassword' | 'done';

export default function ResetPasswordPage() {
  const { language } = useLanguage();
  const m = appMessages[language].auth;

  const [step, setStep] = useState<ResetStep>('email');
  const [email, setEmail] = useState('alex@example.com');
  const [code, setCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');

  async function handleSendEmail(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    if (!email.includes('@')) {
      setError('Enter a valid email.');
      return;
    }
    await mockRepositories.auth.requestPasswordReset(email);
    setStep('code');
  }

  function handleVerifyCode(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    if (!/^\d{6}$/.test(code)) {
      setError(m.wrongCode);
      return;
    }
    setStep('newPassword');
  }

  async function handleSavePassword(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    if (newPassword.length < 8 || newPassword !== confirm) {
      setError('Passwords must match and be at least 8 characters.');
      return;
    }
    await mockRepositories.auth.resetPassword(email, code, newPassword);
    setStep('done');
  }

  return (
    <AuthShell>
      {step === 'email' && (
        <>
          <h1 className="font-heading text-2xl font-bold text-ink">{m.resetTitle}</h1>
          <p className="mt-2 text-sm text-muted">{m.resetSubtitle}</p>
          <form onSubmit={handleSendEmail} className="mt-6 space-y-4">
            <div>
              <label htmlFor="reset-email" className="block text-sm font-medium text-ink">
                {m.email}
              </label>
              <input
                id="reset-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1.5 w-full rounded-[14px] border border-input-border bg-page px-4 py-3 text-sm text-ink"
              />
            </div>
            {error && <p className="text-xs font-semibold text-alert-accent">{error}</p>}
            <Button type="submit" className="w-full">
              {m.sendCode}
            </Button>
          </form>
        </>
      )}

      {step === 'code' && (
        <>
          <h1 className="font-heading text-2xl font-bold text-ink">{m.verifyTitle}</h1>
          <p className="mt-2 text-sm text-muted">
            {m.verifySubtitle} <span className="font-semibold text-ink">{email}</span>
          </p>
          <form onSubmit={handleVerifyCode} className="mt-6 space-y-4">
            <input
              type="text"
              inputMode="numeric"
              maxLength={6}
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
              placeholder="482913"
              className="w-full rounded-[14px] border border-input-border bg-page px-4 py-3 text-center font-heading text-2xl font-bold tracking-[0.4em] text-ink"
            />
            {error && <p className="text-xs font-semibold text-alert-accent">{error}</p>}
            <Button type="submit" className="w-full">
              {m.verifyCta}
            </Button>
          </form>
        </>
      )}

      {step === 'newPassword' && (
        <>
          <h1 className="font-heading text-2xl font-bold text-ink">{m.newPasswordTitle}</h1>
          <form onSubmit={handleSavePassword} className="mt-6 space-y-4">
            <div>
              <label htmlFor="new-pw" className="block text-sm font-medium text-ink">
                {m.newPassword}
              </label>
              <input
                id="new-pw"
                type="password"
                required
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="mt-1.5 w-full rounded-[14px] border border-input-border bg-page px-4 py-3 text-sm text-ink"
              />
            </div>
            <div>
              <label htmlFor="confirm-pw" className="block text-sm font-medium text-ink">
                {m.confirmNewPassword}
              </label>
              <input
                id="confirm-pw"
                type="password"
                required
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                className="mt-1.5 w-full rounded-[14px] border border-input-border bg-page px-4 py-3 text-sm text-ink"
              />
            </div>
            {error && <p className="text-xs font-semibold text-alert-accent">{error}</p>}
            <Button type="submit" className="w-full">
              {m.savePassword}
            </Button>
          </form>
        </>
      )}

      {step === 'done' && (
        <div className="text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-success-surface text-teal-text">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <h1 className="mt-4 font-heading text-2xl font-bold text-ink">Password updated</h1>
          <div className="mt-6">
            <ButtonLink href="/app/login" className="w-full">
              {m.backToLogin}
            </ButtonLink>
          </div>
        </div>
      )}

      {step !== 'done' && (
        <p className="mt-6 text-center text-sm">
          <Link href="/app/login" className="font-semibold text-teal-text hover:underline">
            {m.backToLogin}
          </Link>
        </p>
      )}
    </AuthShell>
  );
}
