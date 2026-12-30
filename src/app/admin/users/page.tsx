'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowUpDown, Download, Search } from 'lucide-react';
import { AdminShell } from '@/components/admin/AdminShell';
import { useAdminPortal } from '@/components/admin/AdminPortalContext';
import { adminMockRepository } from '@/data/mock/adminMock';
import type { AdminUserRecord } from '@/data/adminTypes';
import { downloadCsv } from '@/lib/csv';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { PageTransition, Skeleton } from '@/components/motion/MotionPrimitives';

type SortKey = 'name' | 'joinedAt' | 'cvCount';

export default function AdminUsersPage() {
  const { showToast } = useAdminPortal();
  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState<AdminUserRecord[]>([]);
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'suspended'>('all');
  const [passFilter, setPassFilter] = useState<'all' | 'active' | 'expiring_soon' | 'expired' | 'none'>('all');
  const [sortKey, setSortKey] = useState<SortKey>('joinedAt');
  const [sortAsc, setSortAsc] = useState(false);
  const [page, setPage] = useState(1);
  const pageSize = 5;

  useEffect(() => {
    setLoading(true);
    adminMockRepository
      .listUsers()
      .then(setUsers)
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return users
      .filter((u) => {
        if (q && !u.name.toLowerCase().includes(q) && !u.email.toLowerCase().includes(q)) return false;
        if (statusFilter !== 'all' && u.status !== statusFilter) return false;
        if (passFilter !== 'all' && u.passState !== passFilter) return false;
        return true;
      })
      .sort((a, b) => {
        const dir = sortAsc ? 1 : -1;
        if (sortKey === 'cvCount') return (a.cvCount - b.cvCount) * dir;
        return a[sortKey].localeCompare(b[sortKey]) * dir;
      });
  }, [users, query, statusFilter, passFilter, sortKey, sortAsc]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  function toggleSort(key: SortKey) {
    if (sortKey === key) setSortAsc((s) => !s);
    else {
      setSortKey(key);
      setSortAsc(true);
    }
  }

  function handleExportCsv() {
    downloadCsv(
      'cv-builder-users-demo.csv',
      ['ID', 'Name', 'Email', 'Language', 'Status', 'CV Count', 'Pass State', 'Joined', 'Last Active'],
      filtered.map((u) => [
        u.id,
        u.name,
        u.email,
        u.language,
        u.status,
        u.cvCount,
        u.passState,
        u.joinedAt,
        u.lastActiveAt,
      ])
    );
    showToast(`Exported ${filtered.length} users (Demo data CSV).`);
  }

  return (
    <AdminShell breadcrumbs={[{ label: 'Users' }]}>
      <PageTransition className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="font-heading text-2xl font-bold text-ink sm:text-3xl">Users</h1>
          <Button size="sm" variant="outline" onClick={handleExportCsv}>
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Export CSV</span>
          </Button>
        </div>

        {/* Filters */}
        <Card className="flex flex-wrap items-center gap-3 p-4">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Search name or email..."
              className="w-full rounded-[14px] border border-input-border bg-page py-2 pl-9 pr-3 text-sm text-ink"
            />
          </div>

          <select
            aria-label="Filter by account status"
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value as typeof statusFilter);
              setPage(1);
            }}
            className="rounded-full border border-input-border bg-page px-3.5 py-2 text-xs font-semibold text-ink"
          >
            <option value="all">All statuses</option>
            <option value="active">Active</option>
            <option value="suspended">Suspended</option>
          </select>

          <select
            aria-label="Filter by pass state"
            value={passFilter}
            onChange={(e) => {
              setPassFilter(e.target.value as typeof passFilter);
              setPage(1);
            }}
            className="rounded-full border border-input-border bg-page px-3.5 py-2 text-xs font-semibold text-ink"
          >
            <option value="all">All pass states</option>
            <option value="active">Pass active</option>
            <option value="expiring_soon">Expiring (&lt;7d)</option>
            <option value="expired">Expired</option>
            <option value="none">Free / none</option>
          </select>
        </Card>

        {/* Table */}
        <Card className="overflow-x-auto">
          {loading ? (
            <Skeleton className="h-56" />
          ) : paginated.length === 0 ? (
            <p className="py-10 text-center text-sm text-muted">
              No users match the current filters.
            </p>
          ) : (
            <table className="w-full text-left text-xs">
              <thead className="border-b border-card-border text-muted uppercase">
                <tr>
                  <th className="py-3 pr-3">
                    <button
                      type="button"
                      onClick={() => toggleSort('name')}
                      className="inline-flex items-center gap-1 font-bold hover:text-ink cursor-pointer"
                    >
                      <span>Name</span>
                      <ArrowUpDown className="h-3 w-3" />
                    </button>
                  </th>
                  <th className="py-3 pr-3">Email</th>
                  <th className="py-3 pr-3">
                    <button
                      type="button"
                      onClick={() => toggleSort('joinedAt')}
                      className="inline-flex items-center gap-1 font-bold hover:text-ink cursor-pointer"
                    >
                      <span>Joined</span>
                      <ArrowUpDown className="h-3 w-3" />
                    </button>
                  </th>
                  <th className="py-3 pr-3">Last Active</th>
                  <th className="py-3 pr-3">Language</th>
                  <th className="py-3 pr-3">
                    <button
                      type="button"
                      onClick={() => toggleSort('cvCount')}
                      className="inline-flex items-center gap-1 font-bold hover:text-ink cursor-pointer"
                    >
                      <span>CVs</span>
                      <ArrowUpDown className="h-3 w-3" />
                    </button>
                  </th>
                  <th className="py-3 pr-3">Pass</th>
                  <th className="py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-card-border">
                {paginated.map((u) => (
                  <tr key={u.id} className="hover:bg-mint/30">
                    <td className="py-3 pr-3 font-bold">
                      <Link href={`/admin/users/${u.id}`} className="text-teal-text hover:underline">
                        {u.name}
                      </Link>
                    </td>
                    <td className="py-3 pr-3 text-muted">{u.email}</td>
                    <td className="py-3 pr-3 text-muted">{u.joinedAt}</td>
                    <td className="py-3 pr-3 text-muted">{u.lastActiveAt}</td>
                    <td className="py-3 pr-3 text-ink">{u.language}</td>
                    <td className="py-3 pr-3 font-semibold text-ink">{u.cvCount}</td>
                    <td className="py-3 pr-3">
                      <Badge
                        tone={
                          u.passState === 'active'
                            ? 'mint'
                            : u.passState === 'expiring_soon'
                              ? 'amber'
                              : u.passState === 'expired'
                                ? 'alert'
                                : 'neutral'
                        }
                      >
                        {u.passState.replace('_', ' ')}
                      </Badge>
                    </td>
                    <td className="py-3">
                      <Badge tone={u.status === 'active' ? 'mint' : 'alert'}>{u.status}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {/* Pagination */}
          <div className="mt-4 flex items-center justify-between border-t border-card-border pt-4 text-xs text-muted">
            <span>
              Page {page} of {totalPages} ({filtered.length} users · Demo data)
            </span>
            <div className="flex gap-2">
              <Button
                size="sm"
                variant="outline"
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
              >
                Prev
              </Button>
              <Button
                size="sm"
                variant="outline"
                disabled={page >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              >
                Next
              </Button>
            </div>
          </div>
        </Card>
      </PageTransition>
    </AdminShell>
  );
}
