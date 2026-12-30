'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Download, RefreshCw, RotateCcw, X } from 'lucide-react';
import { AdminShell } from '@/components/admin/AdminShell';
import { useAdminPortal } from '@/components/admin/AdminPortalContext';
import { adminMockRepository } from '@/data/mock/adminMock';
import type { AdminPaymentRecord, AdminPaymentStatus } from '@/data/adminTypes';
import { downloadCsv } from '@/lib/csv';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { PageTransition, Skeleton } from '@/components/motion/MotionPrimitives';

export default function AdminPaymentsPage() {
  const { actorName, requestConfirm, showToast } = useAdminPortal();
  const [loading, setLoading] = useState(true);
  const [payments, setPayments] = useState<AdminPaymentRecord[]>([]);
  const [statusFilter, setStatusFilter] = useState<'all' | AdminPaymentStatus>('all');
  const [selected, setSelected] = useState<AdminPaymentRecord | null>(null);

  useEffect(() => {
    setLoading(true);
    adminMockRepository
      .listPayments()
      .then(setPayments)
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(
    () =>
      statusFilter === 'all'
        ? payments
        : payments.filter((p) => p.status === statusFilter),
    [payments, statusFilter]
  );

  function handleExportCsv() {
    downloadCsv(
      'cv-builder-payments-demo.csv',
      ['Reference', 'User', 'Provider', 'Amount XAF', 'Phone Last 4', 'Status', 'Created'],
      filtered.map((p) => [
        p.reference,
        p.userName,
        p.provider,
        p.amountXaf,
        p.phoneLast4,
        p.status,
        p.createdAt,
      ])
    );
    showToast(`Exported ${filtered.length} payments (Demo data CSV).`);
  }

  async function handleRecheck(p: AdminPaymentRecord) {
    const updated = await adminMockRepository.recheckPaymentStatus(p.id, actorName);
    setPayments((prev) => prev.map((x) => (x.id === updated.id ? updated : x)));
    setSelected(updated);
    showToast(`Status checked for ${updated.reference}: ${updated.status}`);
  }

  function handleRefund(p: AdminPaymentRecord) {
    requestConfirm({
      title: `Mark ${p.reference} as refunded?`,
      description: `Marks this 1,000 XAF payment (•••• ${p.phoneLast4}) as refunded in demo data.`,
      requireReason: true,
      destructive: true,
      confirmLabel: 'Mark refunded',
      onConfirm: async (reason) => {
        const updated = await adminMockRepository.markPaymentRefunded(p.id, reason, actorName);
        setPayments((prev) => prev.map((x) => (x.id === updated.id ? updated : x)));
        setSelected(updated);
        showToast(`${updated.reference} marked as refunded.`);
      },
    });
  }

  return (
    <AdminShell breadcrumbs={[{ label: 'Payments' }]}>
      <PageTransition className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="font-heading text-2xl font-bold text-ink sm:text-3xl">Payments</h1>
          <Button size="sm" variant="outline" onClick={handleExportCsv}>
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Export CSV</span>
          </Button>
        </div>

        <div className="flex flex-wrap gap-2">
          {(['all', 'success', 'pending', 'failed', 'expired', 'refunded'] as const).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold capitalize cursor-pointer ${
                statusFilter === st
                  ? 'bg-primary text-white'
                  : 'border border-card-border bg-card text-muted hover:text-ink'
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        <Card className="overflow-x-auto">
          {loading ? (
            <Skeleton className="h-56" />
          ) : filtered.length === 0 ? (
            <p className="py-10 text-center text-sm text-muted">
              No payments found for this status.
            </p>
          ) : (
            <table className="w-full text-left text-xs">
              <thead className="border-b border-card-border text-muted uppercase">
                <tr>
                  <th className="py-3 pr-3">Reference</th>
                  <th className="py-3 pr-3">User</th>
                  <th className="py-3 pr-3">Provider</th>
                  <th className="py-3 pr-3">Amount</th>
                  <th className="py-3 pr-3">Phone</th>
                  <th className="py-3 pr-3">Status</th>
                  <th className="py-3">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-card-border">
                {filtered.map((p) => (
                  <tr
                    key={p.id}
                    onClick={() => setSelected(p)}
                    className="cursor-pointer hover:bg-mint/40"
                  >
                    <td className="py-3 pr-3 font-mono font-bold text-teal-text">{p.reference}</td>
                    <td className="py-3 pr-3 font-semibold text-ink">{p.userName}</td>
                    <td className="py-3 pr-3 text-muted">
                      {p.provider === 'mtn_momo' ? 'MTN MoMo' : 'Orange Money'}
                    </td>
                    <td className="py-3 pr-3 font-semibold text-ink">
                      {p.amountXaf.toLocaleString()} XAF
                    </td>
                    <td className="py-3 pr-3 font-mono text-ink">•••• {p.phoneLast4}</td>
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
                    <td className="py-3 text-muted">{new Date(p.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </Card>

        {/* Payment Detail Drawer */}
        {selected && (
          <div className="fixed inset-0 z-50 flex justify-end bg-black/50">
            <div className="flex h-full w-full max-w-md flex-col justify-between border-l border-card-border bg-card p-6 shadow-2xl">
              <div className="space-y-5">
                <div className="flex items-center justify-between border-b border-card-border pb-4">
                  <div>
                    <Badge tone="amber">Demo data</Badge>
                    <h2 className="mt-2 font-heading text-xl font-bold text-ink">
                      {selected.reference}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    aria-label="Close drawer"
                    className="rounded-full p-1 text-muted hover:text-ink cursor-pointer"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted">User</span>
                    <span className="font-semibold text-ink">{selected.userName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted">Provider</span>
                    <span className="font-semibold text-ink">
                      {selected.provider === 'mtn_momo' ? 'MTN MoMo' : 'Orange Money'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted">Phone (Last 4)</span>
                    <span className="font-mono font-semibold text-ink">
                      •••• {selected.phoneLast4}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted">Provider Trans ID</span>
                    <span className="font-mono text-xs text-ink">{selected.providerTransId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted">Status</span>
                    <Badge tone={selected.status === 'success' ? 'mint' : 'amber'}>
                      {selected.status}
                    </Badge>
                  </div>
                </div>
              </div>

              <div className="space-y-2.5 border-t border-card-border pt-4">
                <Button
                  size="sm"
                  variant="secondary"
                  className="w-full"
                  onClick={() => void handleRecheck(selected)}
                >
                  <RefreshCw className="h-4 w-4" aria-hidden="true" />
                  <span>Re-check status</span>
                </Button>
                {selected.status !== 'refunded' && (
                  <Button
                    size="sm"
                    variant="outline"
                    className="w-full text-alert-accent"
                    onClick={() => handleRefund(selected)}
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    <span>Mark as refunded</span>
                  </Button>
                )}
              </div>
            </div>
          </div>
        )}
      </PageTransition>
    </AdminShell>
  );
}
