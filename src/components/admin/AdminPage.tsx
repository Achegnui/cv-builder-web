'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { AdminShell } from '@/components/admin/AdminShell';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { PageTransition, Skeleton } from '@/components/motion/MotionPrimitives';
import { useLanguage } from '@/i18n/LanguageProvider';

export function useT() {
  const { language } = useLanguage();
  return (en: string, fr: string) => (String(language).toLowerCase().startsWith('fr') ? fr : en);
}

// Pass a stable loader (module function or useCallback).
export function useLoad<T>(loader: () => Promise<T>) {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState(false);
  const reload = useCallback(() => {
    loader().then((d) => { setData(d); setError(false); }).catch(() => setError(true));
  }, [loader]);
  useEffect(() => { reload(); }, [reload]);
  return { data, error, reload };
}

export function AdminPage({ title, ready, error, retry, children }: {
  title: string; ready: boolean; error: boolean; retry: () => void; children: React.ReactNode;
}) {
  const t = useT();
  return (
    <AdminShell breadcrumbs={[{ label: title }]}>
      <PageTransition className="space-y-6">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="font-heading text-2xl font-bold text-ink sm:text-3xl">{title}</h1>
          <span className="rounded-full bg-amber px-3 py-1 text-xs font-semibold text-[#12201D]">{t('Demo data', 'Données de démonstration')}</span>
        </div>
        {error ? (
          <Card>
            <p className="mb-3 text-sm text-muted">{t('This page could not load.', 'Impossible de charger cette page.')}</p>
            <Button size="sm" onClick={retry}>{t('Try again', 'Réessayer')}</Button>
          </Card>
        ) : ready ? children : <Skeleton className="h-64" />}
      </PageTransition>
    </AdminShell>
  );
}

export function Table({ head, rows }: { head: string[]; rows: React.ReactNode[][] }) {
  const t = useT();
  return (
    <Card className="overflow-x-auto">
      {rows.length === 0 ? (
        <p className="py-8 text-center text-sm text-muted">{t('Nothing here yet.', 'Rien pour le moment.')}</p>
      ) : (
        <table className="w-full text-left text-xs">
          <thead className="border-b border-card-border text-muted">
            <tr>{head.map((h) => <th key={h} className="py-3 pr-3 font-semibold">{h}</th>)}</tr>
          </thead>
          <tbody className="divide-y divide-card-border text-ink">
            {rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j} className="py-3 pr-3">{c}</td>)}</tr>)}
          </tbody>
        </table>
      )}
    </Card>
  );
}

export function Bars({ title, items }: { title: string; items: [string, number][] }) {
  const max = Math.max(1, ...items.map(([, n]) => n));
  return (
    <Card>
      <h2 className="mb-4 font-heading text-base font-bold text-ink">{title}</h2>
      <ul className="space-y-3 text-xs">
        {items.map(([label, n]) => (
          <li key={label}>
            <div className="mb-1 flex justify-between text-muted"><span>{label}</span><span>{n.toLocaleString()}</span></div>
            <div className="h-2 rounded-full bg-page">
              <div className="h-2 rounded-full bg-primary transition-[width] duration-500 motion-reduce:transition-none" style={{ width: `${(n / max) * 100}%` }} />
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}

export const field = 'mt-1 w-full rounded-[14px] border border-input-border bg-page px-3.5 py-2.5 text-sm text-ink';
