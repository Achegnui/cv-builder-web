'use client';

import { AdminPage, Table, useLoad, useT } from '@/components/admin/AdminPage';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { adminMockRepository as repo } from '@/data/mock/adminMock';

const load = () => repo.getSystemHealth();

export default function Page() {
  const t = useT();
  const { data, error, reload } = useLoad(load);
  return (
    <AdminPage title={t('System health', 'Santé du système')} ready={!!data} error={error} retry={reload}>
      {data && <>
        <Button size="sm" variant="outline" onClick={reload}>{t('Refresh', 'Actualiser')}</Button>
        <Table head={[t('Service', 'Service'), t('Status', 'Statut'), t('Latency', 'Latence'), t('Checked', 'Vérifié')]}
          rows={data.services.map((s) => [s.name,
            <Badge key={s.name} tone={s.status === 'operational' ? 'mint' : 'alert'}>{s.status === 'operational' ? t('Operational', 'Opérationnel') : t('Degraded', 'Dégradé')}</Badge>,
            `${s.latencyMs} ms`, s.lastChecked])} />
        <Table head={[t('Recent error', 'Erreur récente'), t('Service', 'Service'), t('When', 'Quand')]}
          rows={data.recentErrors.map((e) => [e.message, e.service, new Date(e.timestamp).toLocaleString()])} />
      </>}
    </AdminPage>
  );
}
