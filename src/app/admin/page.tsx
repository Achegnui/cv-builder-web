'use client';

import React, { useEffect, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Users } from 'lucide-react';
import { AdminShell } from '@/components/admin/AdminShell';
import { useAdminPortal } from '@/components/admin/AdminPortalContext';
import { adminMockRepository } from '@/data/mock/adminMock';
import type { AdminOverviewData } from '@/data/adminTypes';
import { useLanguage } from '@/i18n/LanguageProvider';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { PageTransition, Skeleton } from '@/components/motion/MotionPrimitives';
import { CountUpNumber } from '@/components/admin/CountUpNumber';
import { AdminCharts } from '@/components/admin/AdminCharts';

export default function AdminOverviewPage() {
  const { language } = useLanguage();
  const isFr = language === 'fr';
  const { dateRange } = useAdminPortal();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [data, setData] = useState<AdminOverviewData | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    adminMockRepository
      .getOverview(dateRange)
      .then((res) => {
        if (active) setData(res);
      })
      .catch(() => {
        if (active) setError('Could not load overview metrics.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [dateRange]);

  return (
    <AdminShell breadcrumbs={[{ label: isFr ? 'Vue d’ensemble' : 'Overview' }]}>
      <PageTransition className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h1 className="font-heading text-2xl font-bold text-ink sm:text-3xl">
            {isFr ? 'Vue d’ensemble' : 'Overview'}
          </h1>
          <span className="text-xs font-medium text-muted">
            {isFr ? `Période : ${dateRange} jours` : `Window: Last ${dateRange} days`}
          </span>
        </div>

        {error && (
          <Card className="border-alert-accent bg-alert-surface text-alert-text text-sm font-semibold">
            {error}
          </Card>
        )}

        {loading || !data ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <Skeleton key={i} className="h-28" />
            ))}
          </div>
        ) : (
          <>
            {/* KPIs with period delta */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {data.kpis.map((kpi) => {
                const up = kpi.deltaPercent >= 0;
                return (
                  <Card key={kpi.id} className="p-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-muted">
                        {isFr ? kpi.labelFr : kpi.labelEn}
                      </span>
                      <span
                        className={`inline-flex items-center gap-0.5 text-xs font-bold ${
                          up ? 'text-teal-text' : 'text-alert-accent'
                        }`}
                      >
                        {up ? (
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        {Math.abs(kpi.deltaPercent)}%
                      </span>
                    </div>
                    <p className="mt-3 font-heading text-2xl font-bold text-ink">
                      <CountUpNumber
                        value={kpi.value}
                        suffix={kpi.suffix}
                        decimals={kpi.decimals}
                      />
                    </p>
                  </Card>
                );
              })}
            </div>

            {/* Sign-up & Revenue Charts */}
            <AdminCharts
              data={data.series.map((s) => ({
                date: s.date,
                signups: s.signups,
                revenueXaf: s.revenueXaf,
                exportsCount: s.signups,
                aiCalls: 0,
              }))}
              revenueLabel={isFr ? 'Revenus (XAF · Démo)' : 'Revenue (XAF · Demo data)'}
              exportsLabel={isFr ? 'Inscriptions (Démo)' : 'Sign-ups (Demo data)'}
            />

            {/* Funnel + Active Cohorts + Recent Activity */}
            <div className="grid gap-6 lg:grid-cols-12">
              <Card className="lg:col-span-5 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-heading text-base font-bold text-ink">
                    {isFr ? 'Entonnoir de conversion' : 'Conversion Funnel'}
                  </h2>
                  <Badge tone="neutral">Demo data</Badge>
                </div>
                <div className="space-y-3">
                  {data.funnel.map((step) => (
                    <div key={step.stageEn} className="space-y-1">
                      <div className="flex justify-between text-xs font-semibold">
                        <span className="text-ink">{isFr ? step.stageFr : step.stageEn}</span>
                        <span className="text-muted">
                          {step.count.toLocaleString()} ({step.percent}%)
                        </span>
                      </div>
                      <div className="h-2.5 w-full overflow-hidden rounded-full bg-mint">
                        <div
                          className="h-full rounded-full bg-primary transition-all duration-500"
                          style={{ width: `${step.percent}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="lg:col-span-3 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-heading text-base font-bold text-ink">
                    {isFr ? 'Utilisateurs actifs' : 'Active Users'}
                  </h2>
                  <Users className="h-4 w-4 text-teal-text" aria-hidden="true" />
                </div>
                <div className="space-y-3">
                  {[
                    { label: isFr ? 'Aujourd’hui' : 'Today', val: data.activeCohorts.today },
                    { label: isFr ? 'Cette semaine' : 'This week', val: data.activeCohorts.week },
                    { label: isFr ? 'Ce mois' : 'This month', val: data.activeCohorts.month },
                  ].map((c) => (
                    <div
                      key={c.label}
                      className="flex items-center justify-between rounded-[14px] border border-card-border bg-page px-4 py-3"
                    >
                      <span className="text-xs font-semibold text-muted">{c.label}</span>
                      <span className="font-heading text-lg font-bold text-ink">{c.val}</span>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="lg:col-span-4 space-y-4">
                <h2 className="font-heading text-base font-bold text-ink">
                  {isFr ? 'Activité récente' : 'Recent Activity'}
                </h2>
                <div className="space-y-2.5">
                  {data.recentActivity.map((act) => (
                    <div
                      key={act.id}
                      className="flex items-start justify-between gap-2 rounded-[14px] border border-card-border bg-page px-3.5 py-2.5 text-xs"
                    >
                      <span className="font-medium text-ink">
                        {isFr ? act.summaryFr : act.summaryEn}
                      </span>
                      <span className="shrink-0 text-muted">{act.timestamp}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </>
        )}
      </PageTransition>
    </AdminShell>
  );
}
