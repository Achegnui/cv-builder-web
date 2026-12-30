'use client';

import { AdminPage, Bars, Table, useLoad, useT } from '@/components/admin/AdminPage';
import { adminMockRepository as repo } from '@/data/mock/adminMock';

const load = () => repo.listAiUsage();

export default function Page() {
  const t = useT();
  const { data, error, reload } = useLoad(load);
  const byFeature: Record<string, number> = {};
  data?.forEach((r) => { byFeature[r.feature] = (byFeature[r.feature] ?? 0) + r.calls; });
  return (
    <AdminPage title={t('AI usage', 'Usage de l’IA')} ready={!!data} error={error} retry={reload}>
      {data && <>
        <Bars title={t('Calls by feature', 'Appels par fonction')} items={Object.entries(byFeature).map(([k, n]) => [k.replace('_', ' '), n])} />
        <Table head={[t('Day', 'Jour'), t('User', 'Utilisateur'), t('Feature', 'Fonction'), t('Calls', 'Appels'), t('Failures', 'Échecs'), t('Estimated cost (USD)', 'Coût estimé (USD)')]}
          rows={data.map((r) => [r.day, r.userName, r.feature.replace('_', ' '), r.calls, r.failures, r.estimatedCostUsd.toFixed(4)])} />
      </>}
    </AdminPage>
  );
}
