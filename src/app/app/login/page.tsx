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

export default function LoginPage() {
  const router = useRouter();
  const { language } = useLanguage();
  const m = appMessages[language].auth;

  const [email, setEmail] = useState('alex@example.com');
  const [password, setPassword] = useState('demo1234');
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    if (!email.includes('@') || password.length < 8) {
      setError('Enter a valid email and an 8+ character password.');
      return;
    }
    setLoading(true);
    try {
      await mockRepositories.auth.logIn(email, password);
      router.push('/app');
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthShell>
      <h1 className="font-heading text-2xl font-bold text-ink">{m.loginTitle}</h1>
      <p className="mt-1 text-xs text-muted">{m.demoHint}</p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label htmlFor="login-email" className="block text-sm font-medium text-ink">
            {m.email}
          </label>
          <input
            id="login-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1.5 w-full rounded-[14px] border border-input-border bg-page px-4 py-3 text-sm text-ink"
          />
        </div>

        <div>
          <div className="flex items-center justify-between">
            <label htmlFor="login-password" className="block text-sm font-medium text-ink">
              {m.password}
            </label>
            <Link href="/app/reset-password" className="text-xs font-semibold text-teal-text hover:underline">
              {m.forgotPassword}
            </Link>
          </div>
          <div className="relative mt-1.5">
            <input
              id="login-password"
              type={showPw ? 'text' : 'password'}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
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

        {error && (
          <p role="alert" className="rounded-xl bg-alert-surface px-3.5 py-2.5 text-xs font-semibold text-alert-text">
            {error}
          </p>
        )}

        <Button type="submit" disabled={loading} className="w-full">
          {m.loginCta}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-muted">
        {m.newHere}{' '}
        <Link href="/app/signup" className="font-semibold text-teal-text hover:underline">
          {m.createAccountLink}
        </Link>
      </p>
    </AuthShell>
  );
}
