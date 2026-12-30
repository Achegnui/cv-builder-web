'use client';

import React, { createContext, useCallback, useContext, useState } from 'react';
import { AlertTriangle, CheckCircle2, X } from 'lucide-react';
import type { AdminDateRange, AdminRole } from '@/data/adminTypes';
import { Button } from '@/components/ui/Button';

interface ToastMessage {
  id: string;
  text: string;
  tone: 'success' | 'error';
}

export interface ConfirmOptions {
  title: string;
  description: string;
  confirmLabel?: string;
  requireReason?: boolean;
  requireDeleteWord?: boolean;
  destructive?: boolean;
  onConfirm: (reason: string) => Promise<void> | void;
}

interface AdminPortalContextValue {
  dateRange: AdminDateRange;
  setDateRange: (r: AdminDateRange) => void;
  actorName: string;
  actorRole: AdminRole;
  showToast: (text: string, tone?: 'success' | 'error') => void;
  requestConfirm: (opts: ConfirmOptions) => void;
}

const AdminPortalContext = createContext<AdminPortalContextValue | undefined>(undefined);

export function AdminPortalProvider({ children }: { children: React.ReactNode }) {
  const [dateRange, setDateRange] = useState<AdminDateRange>(30);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [confirmOpts, setConfirmOpts] = useState<ConfirmOptions | null>(null);
  const [reason, setReason] = useState('');
  const [deleteWord, setDeleteWord] = useState('');
  const [busy, setBusy] = useState(false);

  const showToast = useCallback((text: string, tone: 'success' | 'error' = 'success') => {
    const id = `toast-${Date.now()}`;
    setToasts((prev) => [...prev, { id, text, tone }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  }, []);

  const requestConfirm = useCallback((opts: ConfirmOptions) => {
    setReason('');
    setDeleteWord('');
    setConfirmOpts(opts);
  }, []);

  const canConfirm =
    confirmOpts &&
    (!confirmOpts.requireReason || reason.trim().length >= 3) &&
    (!confirmOpts.requireDeleteWord || deleteWord.trim() === 'DELETE');

  async function handleConfirmSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!confirmOpts || !canConfirm) return;
    setBusy(true);
    try {
      await confirmOpts.onConfirm(reason.trim() || 'Admin action');
      setConfirmOpts(null);
    } finally {
      setBusy(false);
    }
  }

  return (
    <AdminPortalContext.Provider
      value={{
        dateRange,
        setDateRange,
        actorName: 'Nadine K.',
        actorRole: 'Owner',
        showToast,
        requestConfirm,
      }}
    >
      {children}

      {/* Toast Stack */}
      <div
        aria-live="polite"
        className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm"
      >
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`flex items-center gap-2.5 rounded-2xl border px-4 py-3 text-xs font-semibold shadow-lg ${
              t.tone === 'error'
                ? 'border-alert-accent bg-alert-surface text-alert-text'
                : 'border-primary bg-card text-ink'
            }`}
          >
            {t.tone === 'error' ? (
              <AlertTriangle className="h-4 w-4 shrink-0 text-alert-accent" />
            ) : (
              <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-text" />
            )}
            <span>{t.text}</span>
          </div>
        ))}
      </div>

      {/* Confirmation Dialog */}
      {confirmOpts && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
        >
          <div className="w-full max-w-md rounded-[20px] border border-card-border bg-card p-6 shadow-xl">
            <div className="flex items-start justify-between gap-2">
              <h2 className="font-heading text-lg font-bold text-ink">{confirmOpts.title}</h2>
              <button
                type="button"
                onClick={() => setConfirmOpts(null)}
                aria-label="Close"
                className="text-muted hover:text-ink cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="mt-2 text-sm text-muted">{confirmOpts.description}</p>

            <form onSubmit={handleConfirmSubmit} className="mt-4 space-y-3">
              {confirmOpts.requireReason && (
                <div>
                  <label className="block text-xs font-semibold text-ink">
                    Reason (logged to Audit Log) *
                  </label>
                  <input
                    type="text"
                    required
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    placeholder="Enter reason (min 3 characters)..."
                    className="mt-1 w-full rounded-[14px] border border-input-border bg-page px-3.5 py-2.5 text-sm text-ink"
                  />
                </div>
              )}

              {confirmOpts.requireDeleteWord && (
                <div>
                  <label className="block text-xs font-semibold text-alert-accent">
                    Type DELETE to confirm *
                  </label>
                  <input
                    type="text"
                    required
                    value={deleteWord}
                    onChange={(e) => setDeleteWord(e.target.value)}
                    placeholder="DELETE"
                    className="mt-1 w-full rounded-[14px] border border-alert-accent bg-page px-3.5 py-2.5 text-sm font-mono text-ink"
                  />
                </div>
              )}

              <div className="flex justify-end gap-2 pt-2">
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => setConfirmOpts(null)}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  size="sm"
                  disabled={!canConfirm || busy}
                  className={confirmOpts.destructive ? 'bg-alert-accent hover:opacity-90' : ''}
                >
                  {confirmOpts.confirmLabel ?? 'Confirm'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminPortalContext.Provider>
  );
}

export function useAdminPortal() {
  const ctx = useContext(AdminPortalContext);
  if (!ctx) throw new Error('useAdminPortal must be used within AdminPortalProvider');
  return ctx;
}
