'use client';

import { AdminPage, Table, useLoad, useT } from '@/components/admin/AdminPage';
import { useAdminPortal } from '@/components/admin/AdminPortalContext';
import type { AdminRole, AdminTeamMember } from '@/data/adminTypes';
import { adminMockRepository as repo } from '@/data/mock/adminMock';

const load = () => repo.listTeam();
const roles: AdminRole[] = ['Owner', 'Support', 'Viewer'];

export default function Page() {
  const t = useT();
  const { actorName, showToast, requestConfirm } = useAdminPortal();
  const { data, error, reload } = useLoad(load);

  const change = (m: AdminTeamMember, role: AdminRole) => {
    if (m.role === 'Owner' && data?.filter((x) => x.role === 'Owner').length === 1) {
      showToast(t('Keep at least one Owner', 'Gardez au moins un Owner'), 'error');
      return;
    }
    requestConfirm({
      title: t('Change role', 'Changer le rôle'),
      description: `${m.name}: ${m.role} → ${role}`,
      requireReason: true,
      onConfirm: async (reason) => {
        await repo.updateTeamRole(m.id, role, reason, actorName);
        reload(); showToast(t('Role updated', 'Rôle mis à jour'));
      },
    });
  };

  return (
    <AdminPage title={t('Team', 'Équipe')} ready={!!data} error={error} retry={reload}>
      <Table head={[t('Name', 'Nom'), 'Email', t('Role', 'Rôle')]}
        rows={(data ?? []).map((m) => [m.name, m.email,
          <select key={m.id} aria-label={`${t('Role', 'Rôle')}: ${m.name}`} value={m.role} onChange={(e) => change(m, e.target.value as AdminRole)} className="rounded-full border border-input-border bg-page px-3 py-1.5">
            {roles.map((r) => <option key={r}>{r}</option>)}
          </select>])} />
      <Table head={[t('Permission', 'Permission'), ...roles]}
        rows={[
          [t('View dashboards', 'Voir les tableaux de bord'), '✓', '✓', '✓'],
          [t('Reply to support', 'Répondre au support'), '✓', '✓', '-'],
          [t('Manage users and payments', 'Gérer utilisateurs et paiements'), '✓', '-', '-'],
          [t('Change settings and team', 'Modifier paramètres et équipe'), '✓', '-', '-'],
        ]} />
    </AdminPage>
  );
}
