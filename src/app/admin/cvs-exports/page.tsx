'use client';

import { useCallback } from 'react';
import { AdminPage, Bars, Table, useLoad, useT } from '@/components/admin/AdminPage';
import { useAdminPortal } from '@/components/admin/AdminPortalContext';
import { adminMockRepository as repo } from '@/data/mock/adminMock';

export default function Page() {
  const t = useT();
  const { dateRange } = useAdminPortal();
  const { data, error, reload } = useLoad(useCallback(() => repo.getCvExportStats(dateRange), [dateRange]));
  return (
    <AdminPage title={t('CVs and exports', 'CV et exports')} ready={!!data} error={error} retry={reload}>
      {data && <>
        <div className="grid gap-4 lg:grid-cols-2">
          <Bars title={t('CVs by format', 'CV par format')} items={data.byFormat.map((f) => [f.format, f.count])} />
          <Bars title={t('CVs by template', 'CV par modèle')} items={data.byTemplate.map((f) => [f.template, f.count])} />
        </div>
        <Table head={[t('Period', 'Période'), t('CVs created', 'CV créés'), t('PDF exports', 'Exports PDF')]}
          rows={data.trends.map((d) => [d.date, d.cvsCreated, d.pdfExports])} />
      </>}
    </AdminPage>
  );
}
