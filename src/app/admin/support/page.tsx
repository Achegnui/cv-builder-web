'use client';

import { useState } from 'react';
import { AdminPage, field, useLoad, useT } from '@/components/admin/AdminPage';
import { useAdminPortal } from '@/components/admin/AdminPortalContext';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import type { AdminSupportTicket } from '@/data/adminTypes';
import { adminMockRepository as repo } from '@/data/mock/adminMock';

const load = () => repo.listTickets();

export default function Page() {
  const t = useT();
  const { actorName, showToast, requestConfirm } = useAdminPortal();
  const { data, error, reload } = useLoad(load);
  const [id, setId] = useState('');
  const [body, setBody] = useState('');
  const ticket = data?.find((x) => x.id === id) ?? data?.[0];
  const names = { open: t('Open', 'Ouvert'), pending: t('Pending', 'En attente'), resolved: t('Resolved', 'Résolu') };

  const send = (status: AdminSupportTicket['status']) => ticket && requestConfirm({
    title: t('Send reply', 'Envoyer la réponse'),
    description: `${ticket.userEmail}: ${names[status]}`,
    onConfirm: async () => {
      await repo.replyToTicket(ticket.id, body.trim(), status, actorName);
      setBody(''); reload(); showToast(t('Reply sent', 'Réponse envoyée'));
    },
  });

  return (
    <AdminPage title="Support" ready={!!data} error={error} retry={reload}>
      {!ticket ? <Card><p className="text-sm text-muted">{t('No tickets.', 'Aucun ticket.')}</p></Card> : (
        <div className="grid gap-4 lg:grid-cols-[1fr_2fr]">
          <div className="space-y-2">
            {data?.map((x) => (
              <button key={x.id} type="button" onClick={() => { setId(x.id); setBody(''); }}
                className={`w-full cursor-pointer rounded-[20px] border bg-card p-4 text-left ${x.id === ticket.id ? 'border-primary' : 'border-card-border'}`}>
                <p className="mb-1 text-sm font-bold text-ink">{x.subject}</p>
                <p className="mb-2 text-xs text-muted">{x.userEmail}</p>
                <Badge tone={x.status === 'resolved' ? 'mint' : x.priority === 'high' ? 'alert' : 'amber'}>{names[x.status]}</Badge>
              </button>
            ))}
          </div>
          <Card>
            <h2 className="mb-4 font-heading text-base font-bold text-ink">{ticket.subject}</h2>
            {ticket.messages.map((m) => (
              <p key={m.id} className={`mb-2 max-w-[85%] rounded-2xl border border-card-border p-3 text-sm text-ink ${m.sender === 'admin' ? 'ml-auto bg-page' : ''}`}>{m.body}</p>
            ))}
            <textarea aria-label={t('Reply', 'Réponse')} rows={3} value={body} onChange={(e) => setBody(e.target.value)} className={field} />
            <div className="mt-3 flex flex-wrap gap-2">
              <Button size="sm" disabled={!body.trim()} onClick={() => send('pending')}>{t('Send, keep pending', 'Envoyer, garder en attente')}</Button>
              <Button size="sm" variant="outline" disabled={!body.trim()} onClick={() => send('resolved')}>{t('Send and resolve', 'Envoyer et résoudre')}</Button>
            </div>
          </Card>
        </div>
      )}
    </AdminPage>
  );
}
