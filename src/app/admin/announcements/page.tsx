'use client';

import { useState } from 'react';
import { AdminPage, Table, field, useLoad, useT } from '@/components/admin/AdminPage';
import { useAdminPortal } from '@/components/admin/AdminPortalContext';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import type { AdminAnnouncement } from '@/data/adminTypes';
import { adminMockRepository as repo } from '@/data/mock/adminMock';

const load = () => repo.listAnnouncements();
const empty = { titleEn: '', titleFr: '', bodyEn: '', bodyFr: '', scheduledFor: '', audience: 'all' as AdminAnnouncement['audience'] };

export default function Page() {
  const t = useT();
  const { actorName, showToast, requestConfirm } = useAdminPortal();
  const { data, error, reload } = useLoad(load);
  const [f, setF] = useState(empty);
  const set = (patch: Partial<typeof empty>) => setF((old) => ({ ...old, ...patch }));
  const valid = [f.titleEn, f.titleFr, f.bodyEn, f.bodyFr, f.scheduledFor].every((v) => v.trim());
  const audiences = { all: t('Everyone', 'Tout le monde'), free_users: t('Free users', 'Utilisateurs gratuits'), active_pass: t('Pass holders', 'Détenteurs d’un pass') };
  const inputs = [['titleEn', t('Title (English)', 'Titre (anglais)')], ['titleFr', t('Title (French)', 'Titre (français)')], ['bodyEn', t('Message (English)', 'Message (anglais)')], ['bodyFr', t('Message (French)', 'Message (français)')]] as const;

  const schedule = () => requestConfirm({
    title: t('Schedule announcement', 'Programmer l’annonce'),
    description: `${f.titleEn} · ${audiences[f.audience]}`,
    onConfirm: async () => {
      await repo.createAnnouncement({ ...f, status: 'scheduled' }, actorName);
      setF(empty); reload(); showToast(t('Announcement scheduled', 'Annonce programmée'));
    },
  });

  return (
    <AdminPage title={t('Announcements', 'Annonces')} ready={!!data} error={error} retry={reload}>
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <div className="space-y-3 text-xs font-semibold text-ink">
            {inputs.map(([key, label]) => <label key={key} className="block">{label}<input className={field} value={f[key]} onChange={(e) => set({ [key]: e.target.value })} /></label>)}
            <label className="block">{t('Audience', 'Destinataires')}
              <select className={field} value={f.audience} onChange={(e) => set({ audience: e.target.value as AdminAnnouncement['audience'] })}>
                {Object.entries(audiences).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
              </select>
            </label>
            <label className="block">{t('Send at', 'Envoyer le')}<input type="datetime-local" className={field} value={f.scheduledFor} onChange={(e) => set({ scheduledFor: e.target.value })} /></label>
            <Button size="sm" disabled={!valid} onClick={schedule}>{t('Schedule', 'Programmer')}</Button>
          </div>
        </Card>
        <Card>
          <h2 className="mb-4 font-heading text-base font-bold text-ink">{t('Preview', 'Aperçu')}</h2>
          {[[f.titleEn, f.bodyEn], [f.titleFr, f.bodyFr]].map(([title, body], i) => (
            <div key={i} className="mb-3 rounded-2xl border border-card-border p-4 text-sm">
              <p className="font-bold text-ink">{title || (i ? 'Titre' : 'Title')}</p>
              <p className="text-muted">{body || '…'}</p>
            </div>
          ))}
        </Card>
      </div>
      <Table head={[t('Title', 'Titre'), t('Audience', 'Destinataires'), t('Send at', 'Envoi'), t('Status', 'Statut')]}
        rows={(data ?? []).map((a) => [t(a.titleEn, a.titleFr), audiences[a.audience], new Date(a.scheduledFor).toLocaleString(), a.status])} />
    </AdminPage>
  );
}
