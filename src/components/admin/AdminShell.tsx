'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Activity,
  Bell,
  ChevronRight,
  Cpu,
  CreditCard,
  FileCheck2,
  FileSpreadsheet,
  KeyRound,
  LayoutDashboard,
  LifeBuoy,
  Megaphone,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  ScrollText,
  Search,
  Settings,
  Shield,
  Users,
  X,
} from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageProvider';
import { LanguageSwitch } from '@/components/i18n/LanguageSwitch';
import { ThemeToggle } from '@/components/theme/ThemeToggle';
import { Badge } from '@/components/ui/Badge';
import { useAdminPortal } from './AdminPortalContext';
import { adminMockRepository } from '@/data/mock/adminMock';
import type { AdminPaymentRecord, AdminUserRecord } from '@/data/adminTypes';

export function AdminShell({
  children,
  breadcrumbs,
}: {
  children: React.ReactNode;
  breadcrumbs?: { label: string; href?: string }[];
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { language } = useLanguage();
  const isFr = language === 'fr';
  const { dateRange, setDateRange, actorName, actorRole } = useAdminPortal();

  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchUsers, setSearchUsers] = useState<AdminUserRecord[]>([]);
  const [searchPayments, setSearchPayments] = useState<AdminPaymentRecord[]>([]);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  useEffect(() => {
    if (!searchQuery.trim()) return;
    void Promise.all([
      adminMockRepository.listUsers(),
      adminMockRepository.listPayments(),
    ]).then(([u, p]) => {
      setSearchUsers(u);
      setSearchPayments(p);
    });
  }, [searchQuery]);

  const navItems = [
    { href: '/admin', label: isFr ? 'Vue d’ensemble' : 'Overview', icon: LayoutDashboard, exact: true },
    { href: '/admin/users', label: isFr ? 'Utilisateurs' : 'Users', icon: Users },
    { href: '/admin/payments', label: isFr ? 'Paiements' : 'Payments', icon: CreditCard },
    { href: '/admin/passes', label: isFr ? 'Pass 30 jours' : 'Passes', icon: KeyRound },
    { href: '/admin/cvs-exports', label: isFr ? 'CV & Exports' : 'CVs & Exports', icon: FileSpreadsheet },
    { href: '/admin/ai-usage', label: isFr ? 'Usage IA' : 'AI Usage', icon: Cpu },
    { href: '/admin/support', label: 'Support', icon: LifeBuoy },
    { href: '/admin/announcements', label: isFr ? 'Annonces' : 'Announcements', icon: Megaphone },
    { href: '/admin/settings', label: isFr ? 'Paramètres' : 'Settings', icon: Settings },
    { href: '/admin/team', label: isFr ? 'Équipe' : 'Team', icon: Shield },
    { href: '/admin/audit-log', label: isFr ? 'Journal d’audit' : 'Audit Log', icon: ScrollText },
    { href: '/admin/system-health', label: isFr ? 'Santé système' : 'System Health', icon: Activity },
  ];

  const isActive = (href: string, exact?: boolean) =>
    exact ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);

  const q = searchQuery.trim().toLowerCase();
  const matchedUsers = q
    ? searchUsers.filter(
        (u) => u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q)
      )
    : [];
  const matchedPayments = q
    ? searchPayments.filter(
        (p) => p.reference.toLowerCase().includes(q) || p.phoneLast4.includes(q)
      )
    : [];

  return (
    <div className="flex min-h-screen bg-page text-ink">
      {/* Desktop Collapsible Sidebar */}
      <aside
        className={`hidden lg:flex flex-col border-r border-card-border bg-card transition-all duration-200 ${
          collapsed ? 'w-[74px]' : 'w-64'
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-card-border px-4">
          <Link href="/admin" className="flex items-center gap-2.5 overflow-hidden">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary text-white">
              <FileCheck2 className="h-5 w-5" aria-hidden="true" />
            </span>
            {!collapsed && (
              <span className="font-heading text-base font-bold whitespace-nowrap">
                CV Builder Admin
              </span>
            )}
          </Link>
          <button
            type="button"
            onClick={() => setCollapsed((c) => !c)}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className="rounded-lg p-1.5 text-muted hover:bg-mint/60 hover:text-ink cursor-pointer"
          >
            {collapsed ? (
              <PanelLeftOpen className="h-4 w-4" />
            ) : (
              <PanelLeftClose className="h-4 w-4" />
            )}
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto p-3" aria-label="Admin navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href, item.exact);
            return (
              <Link
                key={item.href}
                href={item.href}
                title={collapsed ? item.label : undefined}
                className={`flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-semibold transition-colors ${
                  active
                    ? 'bg-primary text-white'
                    : 'text-muted hover:bg-mint/60 hover:text-ink'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                {!collapsed && <span className="truncate">{item.label}</span>}
              </Link>
            );
          })}
        </nav>

        {!collapsed && (
          <div className="border-t border-card-border p-4">
            <Badge tone="amber" className="w-full justify-center">
              Demo data
            </Badge>
          </div>
        )}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="fixed inset-0 bg-black/50" onClick={() => setMobileOpen(false)} />
          <aside className="relative z-10 flex w-72 flex-col bg-card border-r border-card-border">
            <div className="flex h-16 items-center justify-between border-b border-card-border px-4">
              <span className="font-heading text-base font-bold">CV Builder Admin</span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="p-1.5 text-muted cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex-1 space-y-1 overflow-y-auto p-3">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.href, item.exact);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-semibold ${
                      active ? 'bg-primary text-white' : 'text-muted hover:bg-mint/60'
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </aside>
        </div>
      )}

      {/* Main Column */}
      <div className="flex flex-1 flex-col min-w-0">
        {/* Top Utility Bar */}
        <header className="sticky top-0 z-30 border-b border-card-border bg-page/95 backdrop-blur-md">
          <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6">
            <div className="flex items-center gap-2 min-w-0">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open menu"
                className="rounded-xl border border-input-border bg-card p-2 text-ink lg:hidden cursor-pointer"
              >
                <Menu className="h-4 w-4" />
              </button>

              {/* Breadcrumbs */}
              <nav aria-label="Breadcrumb" className="hidden sm:flex items-center gap-1.5 text-xs font-medium text-muted">
                <Link href="/admin" className="hover:text-teal-text">
                  Admin
                </Link>
                {breadcrumbs?.map((b) => (
                  <React.Fragment key={b.label}>
                    <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                    {b.href ? (
                      <Link href={b.href} className="hover:text-teal-text">
                        {b.label}
                      </Link>
                    ) : (
                      <span className="font-semibold text-ink">{b.label}</span>
                    )}
                  </React.Fragment>
                ))}
              </nav>
            </div>

            {/* Global Search */}
            <div className="relative flex-1 max-w-xs">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={isFr ? 'Rechercher utilisateur, réf...' : 'Search user, ref, last4...'}
                className="w-full rounded-full border border-input-border bg-card py-1.5 pl-8 pr-3 text-xs text-ink"
              />
              {q && (
                <div className="absolute left-0 right-0 top-10 z-40 rounded-2xl border border-card-border bg-card p-2 shadow-xl text-xs">
                  {matchedUsers.length === 0 && matchedPayments.length === 0 ? (
                    <p className="p-2 text-muted">No matches in demo data.</p>
                  ) : (
                    <div className="space-y-1">
                      {matchedUsers.slice(0, 3).map((u) => (
                        <button
                          key={u.id}
                          type="button"
                          onClick={() => {
                            setSearchQuery('');
                            router.push(`/admin/users/${u.id}`);
                          }}
                          className="flex w-full items-center justify-between rounded-xl px-2.5 py-1.5 text-left hover:bg-mint/60 cursor-pointer"
                        >
                          <span className="font-semibold text-ink">{u.name}</span>
                          <span className="text-muted">User</span>
                        </button>
                      ))}
                      {matchedPayments.slice(0, 3).map((p) => (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => {
                            setSearchQuery('');
                            router.push('/admin/payments');
                          }}
                          className="flex w-full items-center justify-between rounded-xl px-2.5 py-1.5 text-left hover:bg-mint/60 cursor-pointer"
                        >
                          <span className="font-mono font-semibold text-ink">{p.reference}</span>
                          <span className="text-muted">•••• {p.phoneLast4}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Controls */}
            <div className="flex items-center gap-2">
              <select
                aria-label="Date range"
                value={dateRange}
                onChange={(e) => setDateRange(Number(e.target.value) as 7 | 30 | 90)}
                className="hidden md:block rounded-full border border-input-border bg-card px-3 py-1.5 text-xs font-semibold text-ink"
              >
                <option value={7}>Last 7d</option>
                <option value={30}>Last 30d</option>
                <option value={90}>Last 90d</option>
              </select>

              <div className="relative">
                <button
                  type="button"
                  onClick={() => setNotifOpen((o) => !o)}
                  aria-label="Notifications"
                  className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-input-border bg-card text-ink hover:bg-mint/60 cursor-pointer"
                >
                  <Bell className="h-4 w-4" />
                  <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-alert-accent" />
                </button>
                {notifOpen && (
                  <div className="absolute right-0 top-12 z-40 w-72 rounded-[16px] border border-card-border bg-card p-3 shadow-xl text-xs space-y-2">
                    <p className="font-bold text-ink">Notifications (Demo data)</p>
                    <div className="rounded-xl bg-page p-2.5">
                      <p className="font-semibold text-ink">Pending payment pay-903</p>
                      <p className="text-muted">MTN MoMo •••• 2290 awaiting PIN</p>
                    </div>
                    <div className="rounded-xl bg-page p-2.5">
                      <p className="font-semibold text-ink">1 pass expiring within 7 days</p>
                      <p className="text-muted">Fabiola Ndongo (3-day reminder queued)</p>
                    </div>
                  </div>
                )}
              </div>

              <LanguageSwitch />
              <ThemeToggle />

              <div className="relative">
                <button
                  type="button"
                  onClick={() => setProfileOpen((o) => !o)}
                  className="hidden sm:inline-flex h-10 items-center gap-2 rounded-full border border-input-border bg-card px-3 text-xs font-semibold text-ink hover:bg-mint/60 cursor-pointer"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white">
                    NK
                  </span>
                  <span>{actorName}</span>
                </button>
                {profileOpen && (
                  <div className="absolute right-0 top-12 z-40 w-52 rounded-[16px] border border-card-border bg-card p-3 shadow-xl text-xs space-y-2">
                    <p className="font-bold text-ink">{actorName}</p>
                    <Badge tone="mint">{actorRole}</Badge>
                    <div className="border-t border-card-border pt-2">
                      <Link href="/" className="block text-teal-text font-semibold hover:underline">
                        Back to public site
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 py-6 sm:px-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-card-border bg-mint/40 px-4 py-2.5 text-xs">
            <span className="font-semibold text-teal-text">
              Demo data · Privacy guard active: CV content &amp; Evidence Vault facts are hidden; phone numbers show only the last 4 digits.
            </span>
            <Badge tone="amber">Demo data</Badge>
          </div>
          {children}
        </main>
      </div>
    </div>
  );
}
