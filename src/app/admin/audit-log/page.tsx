'use client';

import { useState } from 'react';
import { AdminPage, Table, field, useLoad, useT } from '@/components/admin/AdminPage';
import { adminMockRepository as repo } from '@/data/mock/adminMock';

const load = () => repo.listAuditLog();

export default function Page() {
  const t = useT();
  const { data, error, reload } = useLoad(load);
  const [q, setQ] = useState('');
  const shown = (data ?? []).filter((a) => `${a.actor} ${a.action} ${a.target} ${a.reason}`.toLowerCase().includes(q.toLowerCase()));
  return (
    <AdminPage title={t('Audit log', 'Journal d’audit')} ready={!!data} error={error} retry={reload}>
      <input aria-label={t('Search', 'Rechercher')} placeholder={t('Search', 'Rechercher')} value={q} onChange={(e) => setQ(e.target.value)} className={`${field} max-w-sm`} />
      <Table head={[t('When', 'Quand'), t('Who', 'Qui'), 'Action', t('Target', 'Cible'), t('Reason', 'Motif')]}
        rows={shown.map((a) => [new Date(a.timestamp).toLocaleString(), `${a.actor} (${a.actorRole})`, a.action.replaceAll('_', ' ').toLowerCase(), a.target, a.reason])} />
    </AdminPage>
  );
}
