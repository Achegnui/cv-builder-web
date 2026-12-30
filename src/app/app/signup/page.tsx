'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff } from 'lucide-react';
import { AuthShell } from '@/components/app/AuthShell';
import { Button } from '@/components/ui/Button';
import { useLanguage } from '@/i18n/LanguageProvider';
import { appMessages } from '@/i18n/appMessages';
import { mockRepositories } from '@/data/mock';

export default function SignUpPage() {
  const router = useRouter();
  const { language } = useLanguage();
  const m = appMessages[language].auth;

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    if (fullName.trim().length < 2) {
      setError('Enter at least 2 characters for your name.');
      return;
    }
    if (!email.includes('@')) {
      setError('Enter a valid email address.');
      return;
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }
    if (password !== confirm) {
      setError('Passwords do not match.');
      return;
    }

    setSubmitting(true);
    try {
      await mockRepositories.auth.signUp({ fullName: fullName.trim(), email: email.trim(), password });
      router.push(`/app/verify-email?email=${encodeURIComponent(email.trim())}`);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthShell>
      <h1 className="font-heading text-2xl font-bold text-ink">{m.signUpTitle}</h1>
      <p className="mt-1 text-xs text-muted">{m.demoHint}</p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label htmlFor="signup-name" className="block text-sm font-medium text-ink">
            {m.fullName}
          </label>
          <input
            id="signup-name"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Alex Morgan"
            className="mt-1.5 w-full rounded-[14px] border border-input-border bg-page px-4 py-3 text-sm text-ink"
          />
        </div>

        <div>
          <label htmlFor="signup-email" className="block text-sm font-medium text-ink">
            {m.email}
          </label>
          <input
            id="signup-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="alex@example.com"
            className="mt-1.5 w-full rounded-[14px] border border-input-border bg-page px-4 py-3 text-sm text-ink"
          />
        </div>

        <div>
          <label htmlFor="signup-password" className="block text-sm font-medium text-ink">
            {m.password}
          </label>
          <div className="relative mt-1.5">
            <input
              id="signup-password"
              type={showPw ? 'text' : 'password'}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-[14px] border border-input-border bg-page px-4 py-3 pr-11 text-sm text-ink"
            />
            <button
              type="button"
              onClick={() => setShowPw((v) => !v)}
              aria-label={showPw ? 'Hide password' : 'Show password'}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-ink cursor-pointer"
            >
              {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <div>
          <label htmlFor="signup-confirm" className="block text-sm font-medium text-ink">
            {m.confirmPassword}
          </label>
          <input
            id="signup-confirm"
            type={showPw ? 'text' : 'password'}
            required
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            placeholder="••••••••"
            className="mt-1.5 w-full rounded-[14px] border border-input-border bg-page px-4 py-3 text-sm text-ink"
          />
        </div>

        {error && (
          <p role="alert" className="rounded-xl bg-alert-surface px-3.5 py-2.5 text-xs font-semibold text-alert-text">
            {error}
          </p>
        )}

        <Button type="submit" disabled={submitting} className="w-full">
          {m.signUpCta}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-muted">
        {m.alreadyHaveAccount}{' '}
        <Link href="/app/login" className="font-semibold text-teal-text hover:underline">
          {m.logInLink}
        </Link>
      </p>
    </AuthShell>
  );
}
