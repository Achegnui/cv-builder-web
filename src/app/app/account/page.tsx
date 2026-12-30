'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Download, Trash2 } from 'lucide-react';
import { AppShell } from '@/components/app/AppShell';
import { useAppData } from '@/components/app/AppDataProvider';
import { useLanguage } from '@/i18n/LanguageProvider';
import { appMessages } from '@/i18n/appMessages';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { PageTransition } from '@/components/motion/MotionPrimitives';

export default function AccountPage() {
  const { language } = useLanguage();
  const m = appMessages[language].settings;
  const { profile, items, cvs, facts, updateProfile } = useAppData();

  const [fullName, setFullName] = useState(profile?.display_name ?? 'Alex Morgan');
  const [email, setEmail] = useState('alex@example.com');
  const [saved, setSaved] = useState(false);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    await updateProfile({ display_name: fullName });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  function handleDownloadJson() {
    const blob = new Blob([JSON.stringify({ profile, items, cvs, facts }, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'cv-builder-data.json';
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <AppShell>
      <PageTransition className="mx-auto max-w-2xl space-y-6">
        <Link
          href="/app/settings"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-text hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{m.title}</span>
        </Link>

        <h1 className="font-heading text-2xl font-bold text-ink sm:text-3xl">{m.accountTitle}</h1>

        <Card>
          <form onSubmit={handleSave} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-muted">{m.fullName}</label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="mt-1 w-full rounded-[14px] border border-input-border bg-page px-4 py-2.5 text-sm text-ink"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-muted">{m.email}</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 w-full rounded-[14px] border border-input-border bg-page px-4 py-2.5 text-sm text-ink"
              />
              <p className="mt-1 text-xs text-muted">{m.emailChangeNote}</p>
            </div>
            <Button type="submit" size="sm">
              {m.saveChanges}
            </Button>
            {saved && (
              <p className="text-xs font-semibold text-teal-text">Account changes saved.</p>
            )}
          </form>
        </Card>

        <Card className="space-y-3">
          <Button type="button" variant="outline" size="sm" onClick={handleDownloadJson}>
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>{m.downloadData}</span>
          </Button>
          <div>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="text-alert-accent"
              onClick={() => {
                if (window.confirm(m.deleteConfirm)) {
                  alert('Demo session data reset.');
                }
              }}
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
              <span>{m.deleteData}</span>
            </Button>
          </div>
        </Card>
      </PageTransition>
    </AppShell>
  );
}
