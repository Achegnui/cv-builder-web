export type AdminDateRange = 7 | 30 | 90;

export type AdminRole = 'Owner' | 'Support' | 'Viewer';

export type AdminUserStatus = 'active' | 'suspended';
export type AdminPassState = 'active' | 'expiring_soon' | 'expired' | 'none';
export type AdminPaymentStatus = 'success' | 'pending' | 'failed' | 'expired' | 'refunded';

export interface AdminKpiMetric {
  id: string;
  labelEn: string;
  labelFr: string;
  value: number;
  deltaPercent: number;
  suffix?: string;
  decimals?: number;
}

export interface AdminOverviewData {
  kpis: AdminKpiMetric[];
  series: {
    date: string;
    signups: number;
    revenueXaf: number;
  }[];
  funnel: {
    stageEn: string;
    stageFr: string;
    count: number;
    percent: number;
  }[];
  activeCohorts: {
    today: number;
    week: number;
    month: number;
  };
  recentActivity: {
    id: string;
    summaryEn: string;
    summaryFr: string;
    timestamp: string;
    category: 'user' | 'payment' | 'pass' | 'support';
  }[];
}

export interface AdminUserRecord {
  id: string;
  name: string;
  email: string;
  language: 'English' | 'Français';
  status: AdminUserStatus;
  cvCount: number;
  passState: AdminPassState;
  passExpiresAt: string | null;
  joinedAt: string;
  lastActiveAt: string;
  notes: { id: string; author: string; text: string; createdAt: string }[];
  activityTimeline: { id: string; event: string; timestamp: string }[];
}

export interface AdminPaymentRecord {
  id: string;
  userId: string;
  userName: string;
  reference: string;
  provider: 'mtn_momo' | 'orange_money';
  amountXaf: number;
  phoneLast4: string;
  status: AdminPaymentStatus;
  providerTransId: string;
  createdAt: string;
  updatedAt: string;
}

export interface AdminPassRecord {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  reference: string;
  source: 'fapshi' | 'admin_grant';
  startsAt: string;
  expiresAt: string;
  state: 'active' | 'expiring_soon' | 'expired';
}

export interface AdminCvExportStats {
  byFormat: { format: string; count: number }[];
  byTemplate: { template: string; count: number }[];
  trends: { date: string; cvsCreated: number; pdfExports: number }[];
}

export interface AdminAiUsageRecord {
  id: string;
  userId: string;
  userName: string;
  feature: 'summary_draft' | 'job_match' | 'tailor_bullet' | 'skill_group';
  calls: number;
  failures: number;
  estimatedCostUsd: number;
  day: string;
}

export interface AdminSupportTicket {
  id: string;
  userId: string;
  userEmail: string;
  subject: string;
  status: 'open' | 'pending' | 'resolved';
  priority: 'normal' | 'high';
  createdAt: string;
  messages: { id: string; sender: 'user' | 'admin'; body: string; timestamp: string }[];
}

export interface AdminAnnouncement {
  id: string;
  titleEn: string;
  titleFr: string;
  bodyEn: string;
  bodyFr: string;
  audience: 'all' | 'free_users' | 'active_pass';
  scheduledFor: string;
  status: 'draft' | 'scheduled' | 'sent';
}

export interface AdminPlatformSettings {
  passPriceXaf: number;
  passLengthDays: number;
  dailyAiLimitFree: number;
  dailyAiLimitPass: number;
  enableJobMatch: boolean;
  enableCvImport: boolean;
  maintenanceMode: boolean;
}

export interface AdminTeamMember {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  addedAt: string;
}

export interface AdminAuditEntry {
  id: string;
  actor: string;
  actorRole: AdminRole;
  action: string;
  target: string;
  reason: string;
  timestamp: string;
}

export interface AdminSystemHealth {
  services: {
    name: string;
    kind: 'function' | 'webhook' | 'email' | 'database';
    status: 'operational' | 'degraded';
    latencyMs: number;
    lastChecked: string;
  }[];
  recentErrors: {
    id: string;
    service: string;
    message: string;
    timestamp: string;
  }[];
}

export interface AdminPortalRepository {
  getOverview(range: AdminDateRange): Promise<AdminOverviewData>;
  listUsers(): Promise<AdminUserRecord[]>;
  getUserById(userId: string): Promise<AdminUserRecord | null>;
  addUserNote(userId: string, text: string, actor: string): Promise<AdminUserRecord>;
  suspendUser(userId: string, reason: string, actor: string): Promise<AdminUserRecord>;
  reactivateUser(userId: string, reason: string, actor: string): Promise<AdminUserRecord>;
  sendPasswordReset(userId: string, reason: string, actor: string): Promise<void>;
  grantPass(userId: string, days: number, reason: string, actor: string): Promise<AdminUserRecord>;
  revokePass(userId: string, reason: string, actor: string): Promise<AdminUserRecord>;
  deleteUser(userId: string, reason: string, actor: string): Promise<void>;
  listPayments(): Promise<AdminPaymentRecord[]>;
  recheckPaymentStatus(paymentId: string, actor: string): Promise<AdminPaymentRecord>;
  markPaymentRefunded(paymentId: string, reason: string, actor: string): Promise<AdminPaymentRecord>;
  listPasses(): Promise<AdminPassRecord[]>;
  getCvExportStats(range: AdminDateRange): Promise<AdminCvExportStats>;
  listAiUsage(): Promise<AdminAiUsageRecord[]>;
  listTickets(): Promise<AdminSupportTicket[]>;
  replyToTicket(ticketId: string, body: string, nextStatus: AdminSupportTicket['status'], actor: string): Promise<AdminSupportTicket>;
  listAnnouncements(): Promise<AdminAnnouncement[]>;
  createAnnouncement(input: Omit<AdminAnnouncement, 'id'>, actor: string): Promise<AdminAnnouncement>;
  getSettings(): Promise<AdminPlatformSettings>;
  updateSettings(patch: Partial<AdminPlatformSettings>, reason: string, actor: string): Promise<AdminPlatformSettings>;
  listTeam(): Promise<AdminTeamMember[]>;
  updateTeamRole(memberId: string, role: AdminRole, reason: string, actor: string): Promise<AdminTeamMember[]>;
  listAuditLog(): Promise<AdminAuditEntry[]>;
  getSystemHealth(): Promise<AdminSystemHealth>;
}
