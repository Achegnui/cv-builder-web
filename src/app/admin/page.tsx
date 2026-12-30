'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Activity,
  ArrowLeft,
  CheckCircle2,
  Cpu,
  CreditCard,
  FileCheck2,
  FileDown,
  FileText,
  ShieldAlert,
  TrendingUp,
  UserPlus,
  Users,
} from 'lucide-react';
import { mockRepositories } from '@/data/mock';
import type { AdminChartPoint, AdminKpis, AdminUserSummary } from '@/data/repositories';
import type { AiUsageRow, PaymentRow, WebhookEventRow } from '@/data/types';
import { useLanguage } from '@/i18n/LanguageProvider';
import { LanguageSwitch } from '@/components/i18n/LanguageSwitch';
import { ThemeToggle } from '@/components/theme/ThemeToggle';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { PageTransition, Skeleton } from '@/components/motion/MotionPrimitives';
import { CountUpNumber } from '@/components/admin/CountUpNumber';
import { AdminCharts } from '@/components/admin/AdminCharts';

type RangeDays = 7 | 30 | 90;
type PaymentFilter = 'all' | 'success' | 'pending' | 'failed' | 'expired';

export default function AdminDashboardPage() {
  const { language } = useLanguage();
  const isFr = language === 'fr';

  const [range, setRange] = useState<RangeDays>(30);
  const [statusFilter, setStatusFilter] = useState<PaymentFilter>('all');
  const [loading, setLoading] = useState(true);
  const [kpis, setKpis] = useState<AdminKpis | null>(null);
  const [chartData, setChartData] = useState<AdminChartPoint[]>([]);
  const [users, setUsers] = useState<AdminUserSummary[]>([]);
  const [payments, setPayments] = useState<PaymentRow[]>([]);
  const [aiUsage, setAiUsage] = useState<AiUsageRow[]>([]);
  const [webhooks, setWebhooks] = useState<WebhookEventRow[]>([]);

  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      try {
        const [k, ch, u, p, ai, wh] = await Promise.all([
          mockRepositories.admin.getKpis(range),
          mockRepositories.admin.getChartSeries(range),
          mockRepositories.admin.listUsers(),
          mockRepositories.admin.listPayments(statusFilter),
          mockRepositories.admin.listAiUsage(),
          mockRepositories.admin.listWebhookEvents(),
        ]);
        if (!active) return;
        setKpis(k);
        setChartData(ch);
        setUsers(u);
        setPayments(p);
        setAiUsage(ai);
        setWebhooks(wh);
      } finally {
        if (active) setLoading(false);
      }
    }
    void load();
    return () => {
      active = false;
    };
  }, [range, statusFilter]);

  const kpiCards = kpis
    ? [
        { label: isFr ? 'Utilisateurs' : 'Users', value: kpis.totalUsers, icon: Users },
        { label: isFr ? 'Nouveaux inscrits' : 'New sign-ups', value: kpis.newSignups, icon: UserPlus },
        { label: isFr ? 'Pass actifs' : 'Active passes', value: kpis.activePasses, icon: CreditCard },
        {
          label: isFr ? 'Revenus (XAF)' : 'Revenue (XAF)',
          value: kpis.revenueXaf,
          suffix: ' XAF',
          icon: TrendingUp,
        },
        {
          label: isFr ? 'Taux de succès' : 'Payment success rate',
          value: kpis.paymentSuccessRate,
          decimals: 1,
          suffix: '%',
          icon: CheckCircle2,
        },
        { label: isFr ? 'CV créés' : 'CVs created', value: kpis.cvsCreated, icon: FileText },
        { label: isFr ? 'Exports' : 'Exports', value: kpis.exportsCount, icon: FileDown },
        { label: isFr ? 'Appels IA' : 'AI calls', value: kpis.aiCalls, icon: Cpu },
      ]
    : [];

  const systemServices = [
    { name: isFr ? 'Authentification' : 'Auth service', status: 'Operational', latency: '42 ms' },
    { name: isFr ? 'Base de données' : 'Database', status: 'Operational', latency: '18 ms' },
    { name: isFr ? 'Webhook Mobile Money' : 'Mobile Money Webhook', status: 'Operational', latency: '115 ms' },
    { name: isFr ? 'Export PDF' : 'PDF Export Engine', status: 'Operational', latency: '210 ms' },
    { name: isFr ? 'Passerelle IA' : 'AI Gateway', status: 'Operational', latency: '340 ms' },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-page">
      <header className="sticky top-0 z-30 border-b border-card-border bg-page/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="flex items-center gap-2 font-heading text-lg font-bold text-ink"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-white">
                <FileCheck2 className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>CV Builder Admin</span>
            </Link>
            <Badge tone="amber">Demo data</Badge>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-input-border bg-card px-3.5 py-2 text-xs font-semibold text-ink hover:bg-mint/60"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isFr ? 'Accueil' : 'Site'}</span>
            </Link>
            <LanguageSwitch />
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6">
        <PageTransition className="space-y-8">
          {/* Header & Date Range */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="font-heading text-2xl font-bold text-ink sm:text-3xl">
                {isFr ? 'Tableau de bord Admin' : 'Admin Overview'}
              </h1>
              <p className="mt-1 flex items-center gap-2 text-xs font-medium text-muted">
                <ShieldAlert className="h-4 w-4 text-teal-text shrink-0" aria-hidden="true" />
                <span>
                  {isFr
                    ? 'Données de démo · Le contenu des CV et du Coffre de preuves n’est jamais affiché. Numéros masqués (4 derniers chiffres).'
                    : 'Demo data · CV content and Evidence Vault facts are never displayed. Phone numbers show only the last 4 digits.'}
                </span>
              </p>
            </div>

            <div
              role="group"
              aria-label="Date range"
              className="inline-flex rounded-full border border-input-border bg-card p-1"
            >
              {([7, 30, 90] as const).map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setRange(d)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold cursor-pointer ${
                    range === d ? 'bg-primary text-white' : 'text-muted hover:text-ink'
                  }`}
                >
                  {d}d
                </button>
              ))}
            </div>
          </div>

          {/* KPI Cards */}
          {loading ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <Skeleton key={i} className="h-28" />
              ))}
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {kpiCards.map((kpi) => {
                const Icon = kpi.icon;
                return (
                  <Card key={kpi.label} className="p-5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-muted">{kpi.label}</span>
                      <Icon className="h-4 w-4 text-teal-text" aria-hidden="true" />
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
          )}

          {/* Charts */}
          <AdminCharts
            data={chartData}
            revenueLabel={isFr ? 'Revenus quotidiens (Démo)' : 'Daily Revenue (Demo data)'}
            exportsLabel={isFr ? 'Exports PDF quotidiens (Démo)' : 'Daily PDF Exports (Demo data)'}
          />

          {/* Users Table & System Status */}
          <div className="grid gap-6 lg:grid-cols-12">
            <Card className="lg:col-span-7 overflow-x-auto">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-heading text-lg font-bold text-ink">
                  {isFr ? 'Utilisateurs (sans contenu CV)' : 'Users (metadata only)'}
                </h2>
                <Badge tone="neutral">Demo data</Badge>
              </div>
              <table className="w-full text-left text-xs">
                <thead className="border-b border-card-border text-muted uppercase">
                  <tr>
                    <th className="py-2.5 pr-3">ID</th>
                    <th className="py-2.5 pr-3">{isFr ? 'Initiales' : 'Initials'}</th>
                    <th className="py-2.5 pr-3">{isFr ? 'Langue' : 'Language'}</th>
                    <th className="py-2.5 pr-3">CVs</th>
                    <th className="py-2.5 pr-3">{isFr ? 'Pass' : 'Pass'}</th>
                    <th className="py-2.5">{isFr ? 'Inscrit' : 'Joined'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-card-border">
                  {users.map((u) => (
                    <tr key={u.id}>
                      <td className="py-3 pr-3 font-mono text-muted">{u.id}</td>
                      <td className="py-3 pr-3 font-bold text-ink">{u.initials}</td>
                      <td className="py-3 pr-3 text-muted">{u.language}</td>
                      <td className="py-3 pr-3 font-semibold text-ink">{u.cvCount}</td>
                      <td className="py-3 pr-3">
                        <Badge tone={u.hasActivePass ? 'mint' : 'neutral'}>
                          {u.hasActivePass ? 'Active' : 'Free'}
                        </Badge>
                      </td>
                      <td className="py-3 text-muted">{u.createdAt}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>

            <Card className="lg:col-span-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-heading text-lg font-bold text-ink">
                  {isFr ? 'État du système' : 'System Status'}
                </h2>
                <Activity className="h-4 w-4 text-teal-text" aria-hidden="true" />
              </div>
              <div className="space-y-3">
                {systemServices.map((svc) => (
                  <div
                    key={svc.name}
                    className="flex items-center justify-between rounded-[14px] border border-card-border bg-page px-4 py-3"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-primary" />
                      <span className="text-sm font-semibold text-ink">{svc.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted">{svc.latency}</span>
                      <Badge tone="mint">{svc.status}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Payments Table with Status Filters */}
          <Card className="overflow-x-auto">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2">
                <h2 className="font-heading text-lg font-bold text-ink">
                  {isFr ? 'Paiements Mobile Money' : 'Payments'}
                </h2>
                <Badge tone="amber">Demo data</Badge>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(['all', 'success', 'pending', 'failed', 'expired'] as const).map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatusFilter(st)}
                    className={`rounded-full px-3 py-1 text-xs font-semibold capitalize cursor-pointer ${
                      statusFilter === st
                        ? 'bg-primary text-white'
                        : 'border border-card-border bg-page text-muted hover:text-ink'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            {payments.length === 0 ? (
              <p className="py-6 text-center text-sm text-muted">
                No payments match this status filter.
              </p>
            ) : (
              <table className="w-full text-left text-xs">
                <thead className="border-b border-card-border text-muted uppercase">
                  <tr>
                    <th className="py-2.5 pr-3">Reference</th>
                    <th className="py-2.5 pr-3">Provider</th>
                    <th className="py-2.5 pr-3">Amount</th>
                    <th className="py-2.5 pr-3">Phone (Last 4)</th>
                    <th className="py-2.5 pr-3">Status</th>
                    <th className="py-2.5">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-card-border">
                  {payments.map((p) => (
                    <tr key={p.id}>
                      <td className="py-3 pr-3 font-mono font-semibold text-ink">
                        {p.reference ?? p.id}
                      </td>
                      <td className="py-3 pr-3 text-muted">
                        {p.provider === 'mtn_momo' ? 'MTN MoMo' : 'Orange Money'}
                      </td>
                      <td className="py-3 pr-3 font-semibold text-ink">
                        {p.amount_xaf.toLocaleString('en-US')} XAF
                      </td>
                      <td className="py-3 pr-3 font-mono text-ink">
                        •••• {p.phone_last4 ?? '0000'}
                      </td>
                      <td className="py-3 pr-3">
                        <Badge
                          tone={
                            p.status === 'success'
                              ? 'mint'
                              : p.status === 'pending'
                                ? 'amber'
                                : 'alert'
                          }
                        >
                          {p.status}
                        </Badge>
                      </td>
                      <td className="py-3 text-muted">
                        {new Date(p.created_at).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </Card>

          {/* AI Usage & Webhook Log */}
          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="overflow-x-auto">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-heading text-lg font-bold text-ink">
                  {isFr ? 'Utilisation IA' : 'AI Usage'}
                </h2>
                <Badge tone="neutral">Demo data</Badge>
              </div>
              <table className="w-full text-left text-xs">
                <thead className="border-b border-card-border text-muted uppercase">
                  <tr>
                    <th className="py-2 pr-3">Day</th>
                    <th className="py-2 pr-3">User ID</th>
                    <th className="py-2 pr-3">Kind</th>
                    <th className="py-2">Calls</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-card-border">
                  {aiUsage.map((row) => (
                    <tr key={row.id}>
                      <td className="py-2.5 pr-3 text-muted">{row.day}</td>
                      <td className="py-2.5 pr-3 font-mono text-muted">{row.user_id}</td>
                      <td className="py-2.5 pr-3 font-semibold text-ink">{row.kind}</td>
                      <td className="py-2.5 font-bold text-teal-text">{row.count}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>

            <Card className="overflow-x-auto">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-heading text-lg font-bold text-ink">
                  {isFr ? 'Journal Webhooks' : 'Webhook Log'}
                </h2>
                <Badge tone="neutral">Demo data</Badge>
              </div>
              <div className="space-y-2.5">
                {webhooks.map((wh) => (
                  <div
                    key={wh.id}
                    className="rounded-[14px] border border-card-border bg-page p-3 text-xs"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono font-bold text-ink">{wh.id}</span>
                      <span className="text-muted">
                        {new Date(wh.received_at).toLocaleString()}
                      </span>
                    </div>
                    <pre className="mt-1.5 overflow-x-auto font-mono text-[11px] text-teal-text">
                      {JSON.stringify(wh.payload)}
                    </pre>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </PageTransition>
      </main>
    </div>
  );
}
