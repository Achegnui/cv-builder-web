'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { AdminShell } from '@/components/admin/AdminShell';
import { adminMockRepository } from '@/data/mock/adminMock';
import type { AdminPassRecord } from '@/data/adminTypes';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { PageTransition, Skeleton } from '@/components/motion/MotionPrimitives';

export default function AdminPassesPage() {
  const [loading, setLoading] = useState(true);
  const [passes, setPasses] = useState<AdminPassRecord[]>([]);
  const [filter, setFilter] = useState<'all' | 'active' | 'expiring_soon' | 'expired'>('all');

  useEffect(() => {
    setLoading(true);
    adminMockRepository
      .listPasses()
      .then(setPasses)
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(
    () => (filter === 'all' ? passes : passes.filter((p) => p.state === filter)),
    [passes, filter]
  );

  return (
    <AdminShell breadcrumbs={[{ label: 'Passes' }]}>
      <PageTransition className="space-y-6">
        <h1 className="font-heading text-2xl font-bold text-ink sm:text-3xl">30-Day Passes</h1>

        <div className="flex flex-wrap gap-2">
          {(
            [
              ['all', 'All'],
              ['active', 'Active'],
              ['expiring_soon', 'Expiring within 7 days'],
              ['expired', 'Expired'],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setFilter(key)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold cursor-pointer ${
                filter === key
                  ? 'bg-primary text-white'
                  : 'border border-card-border bg-card text-muted hover:text-ink'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <Card className="overflow-x-auto">
          {loading ? (
            <Skeleton className="h-48" />
          ) : filtered.length === 0 ? (
            <p className="py-10 text-center text-sm text-muted">No passes in this category.</p>
          ) : (
            <table className="w-full text-left text-xs">
              <thead className="border-b border-card-border text-muted uppercase">
                <tr>
                  <th className="py-3 pr-3">User</th>
                  <th className="py-3 pr-3">Reference</th>
                  <th className="py-3 pr-3">Source</th>
                  <th className="py-3 pr-3">Starts</th>
                  <th className="py-3 pr-3">Expires</th>
                  <th className="py-3">State</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-card-border">
                {filtered.map((ps) => (
                  <tr key={ps.id}>
                    <td className="py-3 pr-3">
                      <Link
                        href={`/admin/users/${ps.userId}`}
                        className="font-bold text-teal-text hover:underline"
                      >
                        {ps.userName}
                      </Link>
                      <p className="text-[11px] text-muted">{ps.userEmail}</p>
                    </td>
                    <td className="py-3 pr-3 font-mono text-ink">{ps.reference}</td>
                    <td className="py-3 pr-3 text-muted">{ps.source}</td>
                    <td className="py-3 pr-3 text-muted">
                      {new Date(ps.startsAt).toLocaleDateString()}
                    </td>
                    <td className="py-3 pr-3 text-muted">
                      {new Date(ps.expiresAt).toLocaleDateString()}
                    </td>
                    <td className="py-3">
                      <Badge
                        tone={
                          ps.state === 'active'
                            ? 'mint'
                            : ps.state === 'expiring_soon'
                              ? 'amber'
                              : 'alert'
                        }
                      >
                        {ps.state.replace('_', ' ')}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </Card>
      </PageTransition>
    </AdminShell>
  );
}
