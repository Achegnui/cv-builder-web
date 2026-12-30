'use client';

import React, { Suspense, use, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, KeyRound, Mail, ShieldOff, Trash2, UserCheck } from 'lucide-react';
import { AdminShell } from '@/components/admin/AdminShell';
import { useAdminPortal } from '@/components/admin/AdminPortalContext';
import { adminMockRepository } from '@/data/mock/adminMock';
import type {
  AdminAiUsageRecord,
  AdminPassRecord,
  AdminPaymentRecord,
  AdminUserRecord,
} from '@/data/adminTypes';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { PageTransition, Skeleton } from '@/components/motion/MotionPrimitives';

type TabKey = 'profile' | 'activity' | 'payments' | 'passes' | 'ai' | 'notes';

function UserDetailInner({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const { actorName, requestConfirm, showToast } = useAdminPortal();

  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<AdminUserRecord | null>(null);
  const [payments, setPayments] = useState<AdminPaymentRecord[]>([]);
  const [passes, setPasses] = useState<AdminPassRecord[]>([]);
  const [aiUsage, setAiUsage] = useState<AdminAiUsageRecord[]>([]);
  const [tab, setTab] = useState<TabKey>('profile');
  const [noteText, setNoteText] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    Promise.all([
      adminMockRepository.getUserById(id),
      adminMockRepository.listPayments(),
      adminMockRepository.listPasses(),
      adminMockRepository.listAiUsage(),
    ])
      .then(([u, p, ps, ai]) => {
        if (!active) return;
        setUser(u);
        setPayments(p.filter((x) => x.userId === id));
        setPasses(ps.filter((x) => x.userId === id));
        setAiUsage(ai.filter((x) => x.userId === id));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return (
      <AdminShell breadcrumbs={[{ label: 'Users', href: '/admin/users' }, { label: id }]}>
        <Skeleton className="h-64" />
      </AdminShell>
    );
  }

  if (!user) {
    return (
      <AdminShell breadcrumbs={[{ label: 'Users', href: '/admin/users' }, { label: 'Not found' }]}>
        <Card className="py-12 text-center space-y-3">
          <p className="text-sm text-muted">User not found in demo store.</p>
          <Link href="/admin/users" className="text-sm font-semibold text-teal-text hover:underline">
            Back to Users
          </Link>
        </Card>
      </AdminShell>
    );
  }

  async function handleAddNote(e: React.FormEvent) {
    e.preventDefault();
    if (!user || !noteText.trim()) return;
    const updated = await adminMockRepository.addUserNote(user.id, noteText.trim(), actorName);
    setUser(updated);
    setNoteText('');
    showToast('Admin note added and logged.');
  }

  return (
    <AdminShell breadcrumbs={[{ label: 'Users', href: '/admin/users' }, { label: user.name }]}>
      <PageTransition className="space-y-6">
        <Link
          href="/admin/users"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-text hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Users</span>
        </Link>

        {/* Header Card & Actions */}
        <Card className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="font-heading text-2xl font-bold text-ink">{user.name}</h1>
              <Badge tone={user.status === 'active' ? 'mint' : 'alert'}>{user.status}</Badge>
              <Badge tone={user.passState === 'active' ? 'mint' : 'amber'}>
                Pass: {user.passState}
              </Badge>
            </div>
            <p className="mt-1 text-sm text-muted">
              {user.email} · {user.language} · {user.cvCount} CVs (content hidden)
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {user.status === 'active' ? (
              <Button
                size="sm"
                variant="outline"
                onClick={() =>
                  requestConfirm({
                    title: `Suspend ${user.name}?`,
                    description: 'This blocks web and mobile sign-in until reactivated.',
                    requireReason: true,
                    destructive: true,
                    confirmLabel: 'Suspend user',
                    onConfirm: async (reason) => {
                      const next = await adminMockRepository.suspendUser(user.id, reason, actorName);
                      setUser(next);
                      showToast(`${user.name} suspended.`);
                    },
                  })
                }
              >
                <ShieldOff className="h-3.5 w-3.5" />
                <span>Suspend</span>
              </Button>
            ) : (
              <Button
                size="sm"
                variant="secondary"
                onClick={() =>
                  requestConfirm({
                    title: `Reactivate ${user.name}?`,
                    description: 'Restores full account access.',
                    requireReason: true,
                    confirmLabel: 'Reactivate',
                    onConfirm: async (reason) => {
                      const next = await adminMockRepository.reactivateUser(user.id, reason, actorName);
                      setUser(next);
                      showToast(`${user.name} reactivated.`);
                    },
                  })
                }
              >
                <UserCheck className="h-3.5 w-3.5" />
                <span>Reactivate</span>
              </Button>
            )}

            <Button
              size="sm"
              variant="outline"
              onClick={() =>
                requestConfirm({
                  title: 'Send password reset?',
                  description: `Sends a 6-digit reset code to ${user.email}.`,
                  requireReason: true,
                  confirmLabel: 'Send reset',
                  onConfirm: async (reason) => {
                    await adminMockRepository.sendPasswordReset(user.id, reason, actorName);
                    const next = await adminMockRepository.getUserById(user.id);
                    if (next) setUser(next);
                    showToast('Password reset email queued.');
                  },
                })
              }
            >
              <Mail className="h-3.5 w-3.5" />
              <span>Password reset</span>
            </Button>

            {user.passState === 'active' || user.passState === 'expiring_soon' ? (
              <Button
                size="sm"
                variant="outline"
                onClick={() =>
                  requestConfirm({
                    title: 'Revoke active pass?',
                    description: 'Watermark will reappear on future PDF exports.',
                    requireReason: true,
                    destructive: true,
                    confirmLabel: 'Revoke pass',
                    onConfirm: async (reason) => {
                      const next = await adminMockRepository.revokePass(user.id, reason, actorName);
                      setUser(next);
                      showToast('Pass revoked.');
                    },
                  })
                }
              >
                <KeyRound className="h-3.5 w-3.5" />
                <span>Revoke pass</span>
              </Button>
            ) : (
              <Button
                size="sm"
                variant="amber"
                onClick={() =>
                  requestConfirm({
                    title: 'Grant 30-day pass?',
                    description: 'Grants a complimentary 30-day pass in demo data.',
                    requireReason: true,
                    confirmLabel: 'Grant 30-day pass',
                    onConfirm: async (reason) => {
                      const next = await adminMockRepository.grantPass(user.id, 30, reason, actorName);
                      setUser(next);
                      showToast('30-day pass granted.');
                    },
                  })
                }
              >
                <KeyRound className="h-3.5 w-3.5" />
                <span>Grant pass</span>
              </Button>
            )}

            <Button
              size="sm"
              variant="ghost"
              className="text-alert-accent"
              onClick={() =>
                requestConfirm({
                  title: `Delete ${user.name}?`,
                  description: 'Permanently removes this user from the demo store.',
                  requireReason: true,
                  requireDeleteWord: true,
                  destructive: true,
                  confirmLabel: 'Delete account',
                  onConfirm: async (reason) => {
                    await adminMockRepository.deleteUser(user.id, reason, actorName);
                    showToast('User deleted and logged.');
                    router.push('/admin/users');
                  },
                })
              }
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Delete</span>
            </Button>
          </div>
        </Card>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2">
          {(
            [
              ['profile', 'Profile'],
              ['activity', 'Activity Timeline'],
              ['payments', 'Payments'],
              ['passes', 'Passes'],
              ['ai', 'AI Usage'],
              ['notes', 'Admin Notes'],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setTab(key)}
              className={`rounded-full px-4 py-2 text-xs font-semibold cursor-pointer ${
                tab === key
                  ? 'bg-primary text-white'
                  : 'border border-card-border bg-card text-muted hover:text-ink'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {tab === 'profile' && (
          <Card className="grid gap-4 sm:grid-cols-2 text-sm">
            <div>
              <p className="text-xs text-muted">User ID</p>
              <p className="font-mono font-semibold text-ink">{user.id}</p>
            </div>
            <div>
              <p className="text-xs text-muted">Joined</p>
              <p className="font-semibold text-ink">{user.joinedAt}</p>
            </div>
            <div>
              <p className="text-xs text-muted">Last Active</p>
              <p className="font-semibold text-ink">{user.lastActiveAt}</p>
            </div>
            <div>
              <p className="text-xs text-muted">CVs Created (content private)</p>
              <p className="font-semibold text-ink">{user.cvCount}</p>
            </div>
          </Card>
        )}

        {tab === 'activity' && (
          <Card className="space-y-3">
            {user.activityTimeline.map((a) => (
              <div key={a.id} className="flex justify-between gap-3 border-b border-card-border pb-2.5 text-xs last:border-0">
                <span className="font-medium text-ink">{a.event}</span>
                <span className="text-muted">{new Date(a.timestamp).toLocaleString()}</span>
              </div>
            ))}
          </Card>
        )}

        {tab === 'payments' && (
          <Card>
            {payments.length === 0 ? (
              <p className="text-sm text-muted">No payments for this user.</p>
            ) : (
              <div className="space-y-2 text-xs">
                {payments.map((p) => (
                  <div key={p.id} className="flex items-center justify-between rounded-xl bg-page p-3">
                    <div>
                      <p className="font-mono font-bold text-ink">{p.reference}</p>
                      <p className="text-muted">•••• {p.phoneLast4} · {p.amountXaf} XAF</p>
                    </div>
                    <Badge tone={p.status === 'success' ? 'mint' : 'amber'}>{p.status}</Badge>
                  </div>
                ))}
              </div>
            )}
          </Card>
        )}

        {tab === 'passes' && (
          <Card>
            {passes.length === 0 ? (
              <p className="text-sm text-muted">No passes recorded for this user.</p>
            ) : (
              <div className="space-y-2 text-xs">
                {passes.map((ps) => (
                  <div key={ps.id} className="flex items-center justify-between rounded-xl bg-page p-3">
                    <div>
                      <p className="font-mono font-bold text-ink">{ps.reference}</p>
                      <p className="text-muted">Expires: {new Date(ps.expiresAt).toLocaleDateString()}</p>
                    </div>
                    <Badge tone={ps.state === 'active' ? 'mint' : 'amber'}>{ps.state}</Badge>
                  </div>
                ))}
              </div>
            )}
          </Card>
        )}

        {tab === 'ai' && (
          <Card>
            {aiUsage.length === 0 ? (
              <p className="text-sm text-muted">No AI usage recorded.</p>
            ) : (
              <div className="space-y-2 text-xs">
                {aiUsage.map((row) => (
                  <div key={row.id} className="flex items-center justify-between rounded-xl bg-page p-3">
                    <span className="font-semibold text-ink">{row.feature}</span>
                    <span className="text-muted">
                      {row.calls} calls · {row.failures} failures · ${row.estimatedCostUsd.toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </Card>
        )}

        {tab === 'notes' && (
          <Card className="space-y-4">
            <form onSubmit={handleAddNote} className="flex gap-2">
              <input
                type="text"
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                placeholder="Add internal admin note..."
                className="flex-1 rounded-[14px] border border-input-border bg-page px-3.5 py-2 text-sm text-ink"
              />
              <Button type="submit" size="sm">
                Save note
              </Button>
            </form>
            <div className="space-y-2">
              {user.notes.length === 0 ? (
                <p className="text-xs text-muted">No notes yet.</p>
              ) : (
                user.notes.map((n) => (
                  <div key={n.id} className="rounded-xl bg-page p-3 text-xs">
                    <p className="font-semibold text-ink">{n.text}</p>
                    <p className="mt-1 text-muted">
                      {n.author} · {new Date(n.createdAt).toLocaleString()}
                    </p>
                  </div>
                ))
              )}
            </div>
          </Card>
        )}
      </PageTransition>
    </AdminShell>
  );
}

export default function AdminUserDetailPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<div className="p-8 text-sm text-muted">Loading user…</div>}>
      <UserDetailInner params={params} />
    </Suspense>
  );
}
