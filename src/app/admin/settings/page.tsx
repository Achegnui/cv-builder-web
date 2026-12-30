'use client';

import { useState } from 'react';
import { AdminPage, field, useLoad, useT } from '@/components/admin/AdminPage';
import { useAdminPortal } from '@/components/admin/AdminPortalContext';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import type { AdminPlatformSettings } from '@/data/adminTypes';
import { adminMockRepository as repo } from '@/data/mock/adminMock';

const load = () => repo.getSettings();

export default function Page() {
  const t = useT();
  const { actorName, showToast, requestConfirm } = useAdminPortal();
  const { data, error, reload } = useLoad(load);
  const [patch, setPatch] = useState<Partial<AdminPlatformSettings>>({});
  const s = data && { ...data, ...patch };
  const numbers = [['passPriceXaf', t('Pass price (XAF)', 'Prix du pass (XAF)'), 100], ['passLengthDays', t('Pass length (days)', 'Durée du pass (jours)'), 1], ['dailyAiLimitFree', t('Daily AI limit, free', 'Limite IA par jour, gratuit'), 0], ['dailyAiLimitPass', t('Daily AI limit, pass', 'Limite IA par jour, pass'), 0]] as const;
  const switches = [['enableJobMatch', t('Job matching', 'Comparaison d’offres')], ['enableCvImport', t('CV import', 'Import de CV')], ['maintenanceMode', t('Maintenance mode', 'Mode maintenance')]] as const;
  const valid = !!s && numbers.every(([k, , min]) => Number.isInteger(s[k]) && s[k] >= min);

  const save = () => requestConfirm({
    title: t('Save settings', 'Enregistrer les paramètres'),
    description: Object.entries(patch).map(([k, v]) => `${k}: ${v}`).join(', '),
    requireReason: true,
    destructive: !!patch.maintenanceMode,
    onConfirm: async (reason) => {
      await repo.updateSettings(patch, reason, actorName);
      setPatch({}); reload(); showToast(t('Settings saved', 'Paramètres enregistrés'));
    },
  });

  return (
    <AdminPage title={t('Settings', 'Paramètres')} ready={!!s} error={error} retry={reload}>
      {s && <Card className="max-w-lg">
        <div className="space-y-4 text-sm text-ink">
          {numbers.map(([k, label, min]) => (
            <label key={k} className="block text-xs font-semibold">{label}
              <input type="number" min={min} className={field} value={Number.isNaN(s[k]) ? '' : s[k]} onChange={(e) => setPatch({ ...patch, [k]: e.target.valueAsNumber })} />
            </label>
          ))}
          {switches.map(([k, label]) => (
            <label key={k} className="flex items-center justify-between gap-3">{label}
              <input type="checkbox" role="switch" className="h-5 w-5 accent-[#0E6B5C]" checked={s[k]} onChange={(e) => setPatch({ ...patch, [k]: e.target.checked })} />
            </label>
          ))}
          <Button size="sm" disabled={!valid || Object.keys(patch).length === 0} onClick={save}>{t('Save', 'Enregistrer')}</Button>
        </div>
      </Card>}
    </AdminPage>
  );
}
