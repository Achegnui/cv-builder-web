import type {
  AdminAiUsageRecord,
  AdminAnnouncement,
  AdminAuditEntry,
  AdminCvExportStats,
  AdminDateRange,
  AdminOverviewData,
  AdminPassRecord,
  AdminPaymentRecord,
  AdminPlatformSettings,
  AdminPortalRepository,
  AdminRole,
  AdminSupportTicket,
  AdminSystemHealth,
  AdminTeamMember,
  AdminUserRecord,
} from '../adminTypes';

const NOW = new Date('2026-12-30T01:30:00Z');

let usersStore: AdminUserRecord[] = [
  {
    id: 'u-101',
    name: 'Alex Morgan',
    email: 'alex.morgan@example.com',
    language: 'English',
    status: 'active',
    cvCount: 3,
    passState: 'active',
    passExpiresAt: '2027-01-20T10:16:00Z',
    joinedAt: '2026-11-12',
    lastActiveAt: '2026-12-29',
    notes: [
      {
        id: 'n-1',
        author: 'Nadine K. (Owner)',
        text: 'Verified MTN MoMo receipt manually after network delay.',
        createdAt: '2026-12-06T09:12:00Z',
      },
    ],
    activityTimeline: [
      { id: 'act-1', event: 'Exported PDF (US format, Classic)', timestamp: '2026-12-29T16:05:00Z' },
      { id: 'act-2', event: 'Ran CV Doctor (score 82/100)', timestamp: '2026-12-29T15:50:00Z' },
      { id: 'act-3', event: 'Activated 30-day pass (CVB-PASS-8421)', timestamp: '2026-12-20T10:16:00Z' },
    ],
  },
  {
    id: 'u-102',
    name: 'Fabiola Ndongo',
    email: 'fabiola.ndongo@example.com',
    language: 'Français',
    status: 'active',
    cvCount: 2,
    passState: 'expiring_soon',
    passExpiresAt: '2027-01-03T14:00:00Z',
    joinedAt: '2026-12-02',
    lastActiveAt: '2026-12-29',
    notes: [],
    activityTimeline: [
      { id: 'act-4', event: 'Used Job Match comparison', timestamp: '2026-12-29T11:20:00Z' },
      { id: 'act-5', event: 'Created CV (Europass format)', timestamp: '2026-12-19T08:40:00Z' },
    ],
  },
  {
    id: 'u-103',
    name: 'Jean-Paul Kamga',
    email: 'jp.kamga@example.com',
    language: 'Français',
    status: 'active',
    cvCount: 1,
    passState: 'none',
    passExpiresAt: null,
    joinedAt: '2026-12-26',
    lastActiveAt: '2026-12-28',
    notes: [],
    activityTimeline: [
      { id: 'act-6', event: 'Completed email verification', timestamp: '2026-12-26T14:00:00Z' },
    ],
  },
  {
    id: 'u-104',
    name: 'Claudine Tchoumi',
    email: 'claudine.t@example.com',
    language: 'Français',
    status: 'active',
    cvCount: 4,
    passState: 'expired',
    passExpiresAt: '2026-12-22T09:00:00Z',
    joinedAt: '2026-11-18',
    lastActiveAt: '2026-12-27',
    notes: [],
    activityTimeline: [
      { id: 'act-7', event: '30-day pass expired', timestamp: '2026-12-22T09:00:00Z' },
    ],
  },
  {
    id: 'u-105',
    name: 'Samuel Etoh',
    email: 'samuel.etoh@example.com',
    language: 'English',
    status: 'suspended',
    cvCount: 1,
    passState: 'none',
    passExpiresAt: null,
    joinedAt: '2026-12-10',
    lastActiveAt: '2026-12-15',
    notes: [
      {
        id: 'n-2',
        author: 'Nadine K. (Owner)',
        text: 'Suspended for automated scraping attempt on AI endpoints.',
        createdAt: '2026-12-16T12:00:00Z',
      },
    ],
    activityTimeline: [
      { id: 'act-8', event: 'Account suspended by admin', timestamp: '2026-12-16T12:00:00Z' },
    ],
  },
  {
    id: 'u-106',
    name: 'Miriam Bello',
    email: 'miriam.bello@example.com',
    language: 'English',
    status: 'active',
    cvCount: 2,
    passState: 'active',
    passExpiresAt: '2027-01-25T18:00:00Z',
    joinedAt: '2026-12-14',
    lastActiveAt: '2026-12-30',
    notes: [],
    activityTimeline: [
      { id: 'act-9', event: 'Exported PDF (German format, Modern)', timestamp: '2026-12-30T00:45:00Z' },
    ],
  },
];

let paymentsStore: AdminPaymentRecord[] = [
  {
    id: 'pay-901',
    userId: 'u-101',
    userName: 'Alex Morgan',
    reference: 'CVB-PASS-8421',
    provider: 'mtn_momo',
    amountXaf: 1000,
    phoneLast4: '4567',
    status: 'success',
    providerTransId: 'FAP-20261220-991',
    createdAt: '2026-12-20T10:15:00Z',
    updatedAt: '2026-12-20T10:16:00Z',
  },
  {
    id: 'pay-902',
    userId: 'u-102',
    userName: 'Fabiola Ndongo',
    reference: 'CVB-PASS-6120',
    provider: 'orange_money',
    amountXaf: 1000,
    phoneLast4: '8812',
    status: 'success',
    providerTransId: 'FAP-20261204-214',
    createdAt: '2026-12-04T13:58:00Z',
    updatedAt: '2026-12-04T14:00:00Z',
  },
  {
    id: 'pay-903',
    userId: 'u-103',
    userName: 'Jean-Paul Kamga',
    reference: 'CVB-PASS-7741',
    provider: 'mtn_momo',
    amountXaf: 1000,
    phoneLast4: '2290',
    status: 'pending',
    providerTransId: 'FAP-20261229-405',
    createdAt: '2026-12-29T18:40:00Z',
    updatedAt: '2026-12-29T18:40:00Z',
  },
  {
    id: 'pay-904',
    userId: 'u-104',
    userName: 'Claudine Tchoumi',
    reference: 'CVB-PASS-3310',
    provider: 'orange_money',
    amountXaf: 1000,
    phoneLast4: '5519',
    status: 'failed',
    providerTransId: 'FAP-20261224-112',
    createdAt: '2026-12-24T11:20:00Z',
    updatedAt: '2026-12-24T11:23:00Z',
  },
  {
    id: 'pay-905',
    userId: 'u-106',
    userName: 'Miriam Bello',
    reference: 'CVB-PASS-9512',
    provider: 'mtn_momo',
    amountXaf: 1000,
    phoneLast4: '9034',
    status: 'success',
    providerTransId: 'FAP-20261226-778',
    createdAt: '2026-12-26T17:58:00Z',
    updatedAt: '2026-12-26T18:00:00Z',
  },
];

let passesStore: AdminPassRecord[] = [
  {
    id: 'pass-1',
    userId: 'u-101',
    userName: 'Alex Morgan',
    userEmail: 'alex.morgan@example.com',
    reference: 'CVB-PASS-8421',
    source: 'fapshi',
    startsAt: '2026-12-20T10:16:00Z',
    expiresAt: '2027-01-20T10:16:00Z',
    state: 'active',
  },
  {
    id: 'pass-2',
    userId: 'u-102',
    userName: 'Fabiola Ndongo',
    userEmail: 'fabiola.ndongo@example.com',
    reference: 'CVB-PASS-6120',
    source: 'fapshi',
    startsAt: '2026-12-04T14:00:00Z',
    expiresAt: '2027-01-03T14:00:00Z',
    state: 'expiring_soon',
  },
  {
    id: 'pass-3',
    userId: 'u-104',
    userName: 'Claudine Tchoumi',
    userEmail: 'claudine.t@example.com',
    reference: 'CVB-PASS-1042',
    source: 'fapshi',
    startsAt: '2026-11-22T09:00:00Z',
    expiresAt: '2026-12-22T09:00:00Z',
    state: 'expired',
  },
  {
    id: 'pass-4',
    userId: 'u-106',
    userName: 'Miriam Bello',
    userEmail: 'miriam.bello@example.com',
    reference: 'CVB-PASS-9512',
    source: 'fapshi',
    startsAt: '2026-12-26T18:00:00Z',
    expiresAt: '2027-01-25T18:00:00Z',
    state: 'active',
  },
];

let aiUsageStore: AdminAiUsageRecord[] = [
  { id: 'ai-1', userId: 'u-101', userName: 'Alex Morgan', feature: 'summary_draft', calls: 12, failures: 0, estimatedCostUsd: 0.04, day: '2026-12-29' },
  { id: 'ai-2', userId: 'u-102', userName: 'Fabiola Ndongo', feature: 'job_match', calls: 18, failures: 1, estimatedCostUsd: 0.09, day: '2026-12-29' },
  { id: 'ai-3', userId: 'u-106', userName: 'Miriam Bello', feature: 'tailor_bullet', calls: 9, failures: 0, estimatedCostUsd: 0.05, day: '2026-12-29' },
  { id: 'ai-4', userId: 'u-104', userName: 'Claudine Tchoumi', feature: 'skill_group', calls: 6, failures: 1, estimatedCostUsd: 0.02, day: '2026-12-28' },
];

let ticketsStore: AdminSupportTicket[] = [
  {
    id: 'tkt-401',
    userId: 'u-103',
    userEmail: 'jp.kamga@example.com',
    subject: 'MTN MoMo prompt timed out before PIN entry',
    status: 'open',
    priority: 'high',
    createdAt: '2026-12-29T18:50:00Z',
    messages: [
      {
        id: 'm-1',
        sender: 'user',
        body: 'Bonjour, j’ai lancé le paiement de 1 000 XAF mais le menu USSD a expiré avant que je valide.',
        timestamp: '2026-12-29T18:50:00Z',
      },
    ],
  },
  {
    id: 'tkt-402',
    userId: 'u-102',
    userEmail: 'fabiola.ndongo@example.com',
    subject: 'Europass language grid question',
    status: 'pending',
    priority: 'normal',
    createdAt: '2026-12-28T10:15:00Z',
    messages: [
      {
        id: 'm-2',
        sender: 'user',
        body: 'How do I add a third language to my Europass CV?',
        timestamp: '2026-12-28T10:15:00Z',
      },
      {
        id: 'm-3',
        sender: 'admin',
        body: 'Open Profile > More sections > Languages, add your CEFR levels, and toggle it on in your CV Editor.',
        timestamp: '2026-12-28T11:02:00Z',
      },
    ],
  },
];

let announcementsStore: AdminAnnouncement[] = [
  {
    id: 'ann-1',
    titleEn: 'New Europass & German formats available',
    titleFr: 'Nouveaux formats Europass et Allemand disponibles',
    bodyEn: 'Switch any existing CV to Europass or German Lebenslauf from the CV Editor without retyping.',
    bodyFr: 'Passez n’importe quel CV existant au format Europass ou Lebenslauf allemand sans tout ressaisir.',
    audience: 'all',
    scheduledFor: '2026-12-28T09:00:00Z',
    status: 'sent',
  },
];

let settingsStore: AdminPlatformSettings = {
  passPriceXaf: 1000,
  passLengthDays: 30,
  dailyAiLimitFree: 10,
  dailyAiLimitPass: 50,
  enableJobMatch: true,
  enableCvImport: true,
  maintenanceMode: false,
};

let teamStore: AdminTeamMember[] = [
  { id: 'adm-1', name: 'Nadine K.', email: 'nadine@cvbuilder.demo', role: 'Owner', addedAt: '2026-10-01' },
  { id: 'adm-2', name: 'Brice M.', email: 'brice@cvbuilder.demo', role: 'Support', addedAt: '2026-11-10' },
  { id: 'adm-3', name: 'Clara T.', email: 'clara@cvbuilder.demo', role: 'Viewer', addedAt: '2026-12-01' },
];

let auditStore: AdminAuditEntry[] = [
  {
    id: 'aud-1',
    actor: 'Nadine K.',
    actorRole: 'Owner',
    action: 'SUSPEND_USER',
    target: 'u-105 (Samuel Etoh)',
    reason: 'Automated scraping attempt on AI endpoints',
    timestamp: '2026-12-16T12:00:00Z',
  },
  {
    id: 'aud-2',
    actor: 'Brice M.',
    actorRole: 'Support',
    action: 'REPLY_TICKET',
    target: 'tkt-402',
    reason: 'Provided Europass language instructions',
    timestamp: '2026-12-28T11:02:00Z',
  },
];

function appendAudit(actor: string, actorRole: AdminRole, action: string, target: string, reason: string) {
  auditStore = [
    {
      id: `aud-${Date.now()}`,
      actor,
      actorRole,
      action,
      target,
      reason,
      timestamp: new Date().toISOString(),
    },
    ...auditStore,
  ];
}

export const adminMockRepository: AdminPortalRepository = {
  async getOverview(range: AdminDateRange): Promise<AdminOverviewData> {
    const scale = range === 7 ? 0.35 : range === 30 ? 1 : 2.5;
    const points = range === 7 ? 7 : range === 30 ? 10 : 12;
    return {
      kpis: [
        { id: 'users', labelEn: 'Total users', labelFr: 'Utilisateurs', value: Math.round(1420 * scale), deltaPercent: 12.4 },
        { id: 'signups', labelEn: 'New sign-ups', labelFr: 'Nouveaux inscrits', value: Math.round(184 * scale), deltaPercent: 8.1 },
        { id: 'passes', labelEn: 'Active passes', labelFr: 'Pass actifs', value: Math.round(216 * scale), deltaPercent: 15.2 },
        { id: 'revenue', labelEn: 'Revenue (XAF)', labelFr: 'Revenus (XAF)', value: Math.round(216000 * scale), deltaPercent: 14.8, suffix: ' XAF' },
        { id: 'successRate', labelEn: 'Payment success', labelFr: 'Succès paiement', value: 93.4, deltaPercent: 1.9, decimals: 1, suffix: '%' },
        { id: 'cvs', labelEn: 'CVs created', labelFr: 'CV créés', value: Math.round(2680 * scale), deltaPercent: 9.7 },
        { id: 'exports', labelEn: 'PDF exports', labelFr: 'Exports PDF', value: Math.round(940 * scale), deltaPercent: 11.3 },
        { id: 'ai', labelEn: 'AI calls', labelFr: 'Appels IA', value: Math.round(4120 * scale), deltaPercent: -2.4 },
      ],
      series: Array.from({ length: points }, (_, i) => ({
        date: `D${i + 1}`,
        signups: 14 + ((i * 5) % 16),
        revenueXaf: (5 + (i % 7)) * 1000,
      })),
      funnel: [
        { stageEn: 'Signed up', stageFr: 'Inscrits', count: Math.round(1420 * scale), percent: 100 },
        { stageEn: 'Created CV', stageFr: 'CV créé', count: Math.round(1080 * scale), percent: 76 },
        { stageEn: 'Exported PDF', stageFr: 'PDF exporté', count: Math.round(640 * scale), percent: 45 },
        { stageEn: 'Bought 30-day pass', stageFr: 'Pass 30j acheté', count: Math.round(216 * scale), percent: 15 },
      ],
      activeCohorts: {
        today: 84,
        week: 412,
        month: 1095,
      },
      recentActivity: [
        { id: 'ra-1', summaryEn: 'Miriam Bello exported a German PDF', summaryFr: 'Miriam Bello a exporté un PDF Allemand', timestamp: '12m ago', category: 'pass' },
        { id: 'ra-2', summaryEn: 'New MTN MoMo payment pending (•••• 2290)', summaryFr: 'Nouveau paiement MTN MoMo en attente (•••• 2290)', timestamp: '2h ago', category: 'payment' },
        { id: 'ra-3', summaryEn: 'Support ticket #tkt-401 opened', summaryFr: 'Ticket support #tkt-401 ouvert', timestamp: '2h ago', category: 'support' },
        { id: 'ra-4', summaryEn: 'Alex Morgan renewed 30-day pass', summaryFr: 'Alex Morgan a renouvelé son pass 30j', timestamp: '1d ago', category: 'user' },
      ],
    };
  },

  async listUsers() {
    return usersStore.map((u) => ({ ...u }));
  },

  async getUserById(userId) {
    const found = usersStore.find((u) => u.id === userId);
    return found ? { ...found } : null;
  },

  async addUserNote(userId, text, actor) {
    const idx = usersStore.findIndex((u) => u.id === userId);
    if (idx < 0) throw new Error('User not found');
    const note = { id: `n-${Date.now()}`, author: actor, text, createdAt: new Date().toISOString() };
    usersStore[idx] = { ...usersStore[idx], notes: [note, ...usersStore[idx].notes] };
    appendAudit(actor, 'Owner', 'ADD_USER_NOTE', userId, text);
    return { ...usersStore[idx] };
  },

  async suspendUser(userId, reason, actor) {
    const idx = usersStore.findIndex((u) => u.id === userId);
    if (idx < 0) throw new Error('User not found');
    usersStore[idx] = {
      ...usersStore[idx],
      status: 'suspended',
      activityTimeline: [
        { id: `act-${Date.now()}`, event: `Suspended: ${reason}`, timestamp: new Date().toISOString() },
        ...usersStore[idx].activityTimeline,
      ],
    };
    appendAudit(actor, 'Owner', 'SUSPEND_USER', `${userId} (${usersStore[idx].name})`, reason);
    return { ...usersStore[idx] };
  },

  async reactivateUser(userId, reason, actor) {
    const idx = usersStore.findIndex((u) => u.id === userId);
    if (idx < 0) throw new Error('User not found');
    usersStore[idx] = {
      ...usersStore[idx],
      status: 'active',
      activityTimeline: [
        { id: `act-${Date.now()}`, event: `Reactivated: ${reason}`, timestamp: new Date().toISOString() },
        ...usersStore[idx].activityTimeline,
      ],
    };
    appendAudit(actor, 'Owner', 'REACTIVATE_USER', `${userId} (${usersStore[idx].name})`, reason);
    return { ...usersStore[idx] };
  },

  async sendPasswordReset(userId, reason, actor) {
    const u = usersStore.find((x) => x.id === userId);
    if (!u) throw new Error('User not found');
    u.activityTimeline = [
      { id: `act-${Date.now()}`, event: 'Admin sent password reset email', timestamp: new Date().toISOString() },
      ...u.activityTimeline,
    ];
    appendAudit(actor, 'Owner', 'SEND_PASSWORD_RESET', `${userId} (${u.name})`, reason);
  },

  async grantPass(userId, days, reason, actor) {
    const idx = usersStore.findIndex((u) => u.id === userId);
    if (idx < 0) throw new Error('User not found');
    const expires = new Date(NOW.getTime() + days * 24 * 60 * 60 * 1000).toISOString();
    usersStore[idx] = {
      ...usersStore[idx],
      passState: 'active',
      passExpiresAt: expires,
      activityTimeline: [
        { id: `act-${Date.now()}`, event: `Admin granted ${days}-day pass`, timestamp: new Date().toISOString() },
        ...usersStore[idx].activityTimeline,
      ],
    };
    passesStore = [
      {
        id: `pass-${Date.now()}`,
        userId,
        userName: usersStore[idx].name,
        userEmail: usersStore[idx].email,
        reference: `ADM-GRANT-${Math.floor(1000 + Math.random() * 9000)}`,
        source: 'admin_grant',
        startsAt: new Date().toISOString(),
        expiresAt: expires,
        state: 'active',
      },
      ...passesStore,
    ];
    appendAudit(actor, 'Owner', 'GRANT_PASS', `${userId} (${days}d)`, reason);
    return { ...usersStore[idx] };
  },

  async revokePass(userId, reason, actor) {
    const idx = usersStore.findIndex((u) => u.id === userId);
    if (idx < 0) throw new Error('User not found');
    usersStore[idx] = {
      ...usersStore[idx],
      passState: 'expired',
      passExpiresAt: new Date().toISOString(),
      activityTimeline: [
        { id: `act-${Date.now()}`, event: `Admin revoked pass: ${reason}`, timestamp: new Date().toISOString() },
        ...usersStore[idx].activityTimeline,
      ],
    };
    passesStore = passesStore.map((p) => (p.userId === userId ? { ...p, state: 'expired' } : p));
    appendAudit(actor, 'Owner', 'REVOKE_PASS', `${userId} (${usersStore[idx].name})`, reason);
    return { ...usersStore[idx] };
  },

  async deleteUser(userId, reason, actor) {
    const u = usersStore.find((x) => x.id === userId);
    usersStore = usersStore.filter((x) => x.id !== userId);
    passesStore = passesStore.filter((p) => p.userId !== userId);
    appendAudit(actor, 'Owner', 'DELETE_USER', `${userId} (${u?.name ?? 'Unknown'})`, reason);
  },

  async listPayments() {
    return paymentsStore.map((p) => ({ ...p }));
  },

  async recheckPaymentStatus(paymentId, actor) {
    const idx = paymentsStore.findIndex((p) => p.id === paymentId);
    if (idx < 0) throw new Error('Payment not found');
    const current = paymentsStore[idx];
    const nextStatus = current.status === 'pending' ? 'success' : current.status;
    paymentsStore[idx] = { ...current, status: nextStatus, updatedAt: new Date().toISOString() };
    appendAudit(actor, 'Owner', 'RECHECK_PAYMENT', current.reference, `Checked Fapshi status -> ${nextStatus}`);
    return { ...paymentsStore[idx] };
  },

  async markPaymentRefunded(paymentId, reason, actor) {
    const idx = paymentsStore.findIndex((p) => p.id === paymentId);
    if (idx < 0) throw new Error('Payment not found');
    paymentsStore[idx] = { ...paymentsStore[idx], status: 'refunded', updatedAt: new Date().toISOString() };
    appendAudit(actor, 'Owner', 'REFUND_PAYMENT', paymentsStore[idx].reference, reason);
    return { ...paymentsStore[idx] };
  },

  async listPasses() {
    return passesStore.map((p) => ({ ...p }));
  },

  async getCvExportStats(range) {
    const scale = range === 7 ? 0.35 : range === 30 ? 1 : 2.4;
    return {
      byFormat: [
        { format: 'US', count: Math.round(920 * scale) },
        { format: 'UK', count: Math.round(540 * scale) },
        { format: 'Europass', count: Math.round(480 * scale) },
        { format: 'German', count: Math.round(310 * scale) },
        { format: 'Technical', count: Math.round(280 * scale) },
        { format: 'Academic', count: Math.round(150 * scale) },
      ],
      byTemplate: [
        { template: 'Classic', count: Math.round(1120 * scale) },
        { template: 'Modern', count: Math.round(840 * scale) },
        { template: 'Compact', count: Math.round(460 * scale) },
        { template: 'Academic', count: Math.round(260 * scale) },
      ],
      trends: Array.from({ length: 7 }, (_, i) => ({
        date: `Day ${i + 1}`,
        cvsCreated: 30 + i * 4,
        pdfExports: 18 + i * 3,
      })),
    };
  },

  async listAiUsage() {
    return [...aiUsageStore];
  },

  async listTickets() {
    return ticketsStore.map((t) => ({ ...t }));
  },

  async replyToTicket(ticketId, body, nextStatus, actor) {
    const idx = ticketsStore.findIndex((t) => t.id === ticketId);
    if (idx < 0) throw new Error('Ticket not found');
    ticketsStore[idx] = {
      ...ticketsStore[idx],
      status: nextStatus,
      messages: [
        ...ticketsStore[idx].messages,
        { id: `m-${Date.now()}`, sender: 'admin', body, timestamp: new Date().toISOString() },
      ],
    };
    appendAudit(actor, 'Support', 'REPLY_TICKET', ticketId, `Status -> ${nextStatus}`);
    return { ...ticketsStore[idx] };
  },

  async listAnnouncements() {
    return [...announcementsStore];
  },

  async createAnnouncement(input, actor) {
    const created: AdminAnnouncement = { id: `ann-${Date.now()}`, ...input };
    announcementsStore = [created, ...announcementsStore];
    appendAudit(actor, 'Owner', 'CREATE_ANNOUNCEMENT', created.titleEn, `Audience: ${created.audience}`);
    return created;
  },

  async getSettings() {
    return { ...settingsStore };
  },

  async updateSettings(patch, reason, actor) {
    settingsStore = { ...settingsStore, ...patch };
    appendAudit(actor, 'Owner', 'UPDATE_SETTINGS', Object.keys(patch).join(', '), reason);
    return { ...settingsStore };
  },

  async listTeam() {
    return [...teamStore];
  },

  async updateTeamRole(memberId, role, reason, actor) {
    teamStore = teamStore.map((m) => (m.id === memberId ? { ...m, role } : m));
    appendAudit(actor, 'Owner', 'UPDATE_TEAM_ROLE', `${memberId} -> ${role}`, reason);
    return [...teamStore];
  },

  async listAuditLog() {
    return [...auditStore];
  },

  async getSystemHealth(): Promise<AdminSystemHealth> {
    return {
      services: [
        { name: 'Edge Auth & OTP', kind: 'function', status: 'operational', latencyMs: 42, lastChecked: '1m ago' },
        { name: 'PostgreSQL / RLS', kind: 'database', status: 'operational', latencyMs: 18, lastChecked: '1m ago' },
        { name: 'Fapshi MoMo Webhook', kind: 'webhook', status: 'operational', latencyMs: 115, lastChecked: '2m ago' },
        { name: 'Transactional Email', kind: 'email', status: 'operational', latencyMs: 190, lastChecked: '2m ago' },
        { name: 'AI Fact-Check Gateway', kind: 'function', status: 'operational', latencyMs: 340, lastChecked: '1m ago' },
      ],
      recentErrors: [
        { id: 'err-1', service: 'Fapshi MoMo Webhook', message: 'Upstream timeout on pay-904 (retried & marked failed)', timestamp: '2026-12-24 11:23' },
        { id: 'err-2', service: 'AI Fact-Check Gateway', message: 'Rate limit 429 from u-102 burst', timestamp: '2026-12-29 14:12' },
      ],
    };
  },
};
