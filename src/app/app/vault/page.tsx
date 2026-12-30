'use client';

import React, { useState } from 'react';
import { CheckCircle2, Plus, ShieldCheck, Trash2 } from 'lucide-react';
import { AppShell } from '@/components/app/AppShell';
import { useAppData } from '@/components/app/AppDataProvider';
import { useLanguage } from '@/i18n/LanguageProvider';
import { appMessages } from '@/i18n/appMessages';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { PageTransition } from '@/components/motion/MotionPrimitives';

export default function VaultPage() {
  const { language } = useLanguage();
  const m = appMessages[language].vault;
  const { facts, addVaultFact, toggleVerifyFact, deleteVaultFact } = useAppData();

  const [label, setLabel] = useState('');
  const [value, setValue] = useState('');
  const [unit, setUnit] = useState('');
  const [context, setContext] = useState('');

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!label.trim()) return;
    await addVaultFact({
      label: label.trim(),
      value: value.trim() || null,
      unit: unit.trim() || null,
      context: context.trim() || null,
      verified: true,
    });
    setLabel('');
    setValue('');
    setUnit('');
    setContext('');
  }

  return (
    <AppShell>
      <PageTransition className="space-y-6">
        <div>
          <h1 className="font-heading text-2xl font-bold text-ink sm:text-3xl">{m.title}</h1>
          <p className="mt-1 text-sm text-muted">{m.subtitle}</p>
        </div>

        <Card>
          <h2 className="font-heading text-base font-bold text-ink">{m.addFact}</h2>
          <form onSubmit={handleAdd} className="mt-4 grid gap-3 sm:grid-cols-4">
            <input
              type="text"
              required
              placeholder={m.whatIsIt}
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              className="sm:col-span-2 rounded-[14px] border border-input-border bg-page px-3.5 py-2.5 text-sm text-ink"
            />
            <input
              type="text"
              placeholder={m.value}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              className="rounded-[14px] border border-input-border bg-page px-3.5 py-2.5 text-sm text-ink"
            />
            <input
              type="text"
              placeholder={m.unit}
              value={unit}
              onChange={(e) => setUnit(e.target.value)}
              className="rounded-[14px] border border-input-border bg-page px-3.5 py-2.5 text-sm text-ink"
            />
            <input
              type="text"
              placeholder={m.whereHappened}
              value={context}
              onChange={(e) => setContext(e.target.value)}
              className="sm:col-span-3 rounded-[14px] border border-input-border bg-page px-3.5 py-2.5 text-sm text-ink"
            />
            <Button type="submit" size="sm">
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>{m.saveFact}</span>
            </Button>
          </form>
        </Card>

        {facts.length === 0 ? (
          <Card className="py-10 text-center text-sm text-muted">{m.emptyState}</Card>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {facts.map((fact) => (
              <Card key={fact.id} className="flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-heading text-lg font-bold text-ink">
                        {fact.label}
                        {fact.value ? `: ${fact.value}` : ''}
                        {fact.unit ? ` ${fact.unit}` : ''}
                      </h3>
                      {fact.context && <p className="mt-1 text-xs text-muted">{fact.context}</p>}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {fact.imported && <Badge tone="neutral">{m.imported}</Badge>}
                      <Badge tone={fact.verified ? 'mint' : 'amber'}>
                        {fact.verified ? m.verified : m.unverified}
                      </Badge>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-card-border pt-3">
                  <button
                    type="button"
                    onClick={() => void toggleVerifyFact(fact.id, !fact.verified)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-text hover:underline cursor-pointer"
                  >
                    {fact.verified ? (
                      <>
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                        <span>{m.verified}</span>
                      </>
                    ) : (
                      <>
                        <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                        <span>{m.verifyAction}</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    aria-label={`Delete ${fact.label}`}
                    onClick={() => void deleteVaultFact(fact.id)}
                    className="rounded-lg p-1.5 text-alert-accent hover:bg-alert-surface cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </PageTransition>
    </AppShell>
  );
}
