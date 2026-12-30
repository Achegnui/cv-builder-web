import type {
  AiUsageRow,
  CvRow,
  DoctorIssue,
  EntitlementRow,
  JobMatchReport,
  PaymentProvider,
  PaymentRow,
  ProfileItemRow,
  ProfileRow,
  ProfileSectionType,
  SavedJobRow,
  VaultFactRow,
  WebhookEventRow,
} from './types';

export interface AuthSession {
  userId: string;
  email: string;
  displayName: string;
  emailVerified: boolean;
}

export interface AuthRepository {
  getSession(): Promise<AuthSession | null>;
  signUp(input: { fullName: string; email: string; password: string }): Promise<AuthSession>;
  verifyEmailCode(email: string, code: string): Promise<boolean>;
  logIn(email: string, password: string): Promise<AuthSession>;
  requestPasswordReset(email: string): Promise<void>;
  resetPassword(email: string, code: string, newPassword: string): Promise<boolean>;
  logOut(): Promise<void>;
}

export interface ProfileRepository {
  getProfile(userId: string): Promise<ProfileRow | null>;
  updateProfile(userId: string, patch: Partial<ProfileRow>): Promise<ProfileRow>;
  listItems(userId: string, section?: ProfileSectionType): Promise<ProfileItemRow[]>;
  upsertItem(
    userId: string,
    item: Omit<ProfileItemRow, 'id' | 'created_at' | 'updated_at' | 'user_id'> & { id?: string }
  ): Promise<ProfileItemRow>;
  deleteItem(userId: string, itemId: string): Promise<void>;
}

export interface CvRepository {
  listCvs(userId: string): Promise<CvRow[]>;
  getCv(cvId: string): Promise<CvRow | null>;
  createCv(input: Pick<CvRow, 'user_id' | 'name' | 'region_id' | 'template_id'>): Promise<CvRow>;
  updateCv(cvId: string, patch: Partial<CvRow>): Promise<CvRow>;
  duplicateCv(cvId: string): Promise<CvRow>;
  deleteCv(cvId: string): Promise<void>;
}

export interface VaultRepository {
  listFacts(userId: string): Promise<VaultFactRow[]>;
  addFact(
    userId: string,
    fact: Omit<VaultFactRow, 'id' | 'user_id' | 'created_at' | 'updated_at'>
  ): Promise<VaultFactRow>;
  updateFact(factId: string, patch: Partial<VaultFactRow>): Promise<VaultFactRow>;
  deleteFact(factId: string): Promise<void>;
}

export interface DoctorRepository {
  analyzeCv(cvId: string): Promise<{ score: number; issues: DoctorIssue[] }>;
  resolveIssue(issueId: string): Promise<void>;
}

export interface JobMatchRepository {
  listSavedJobs(userId: string): Promise<SavedJobRow[]>;
  saveJob(userId: string, title: string, body: string): Promise<SavedJobRow>;
  activateJob(userId: string, jobId: string): Promise<void>;
  getMatchReport(userId: string, jobId: string): Promise<JobMatchReport>;
}

export interface PaymentRepository {
  getActiveEntitlement(userId: string): Promise<EntitlementRow | null>;
  listPayments(userId: string): Promise<PaymentRow[]>;
  initiateMobileMoneyPayment(input: {
    userId: string;
    provider: PaymentProvider;
    phoneNumber: string;
  }): Promise<PaymentRow>;
  pollPaymentStatus(paymentId: string): Promise<PaymentRow>;
}

export interface AdminUserSummary {
  id: string;
  initials: string;
  language: string;
  setupDone: boolean;
  hasActivePass: boolean;
  cvCount: number;
  createdAt: string;
}

export interface AdminKpis {
  totalUsers: number;
  newSignups: number;
  activePasses: number;
  revenueXaf: number;
  paymentSuccessRate: number;
  cvsCreated: number;
  exportsCount: number;
  aiCalls: number;
}

export interface AdminChartPoint {
  date: string;
  signups: number;
  revenueXaf: number;
  exportsCount: number;
  aiCalls: number;
}

export interface AdminRepository {
  getKpis(rangeDays: 7 | 30 | 90): Promise<AdminKpis>;
  getChartSeries(rangeDays: 7 | 30 | 90): Promise<AdminChartPoint[]>;
  listUsers(): Promise<AdminUserSummary[]>;
  listPayments(statusFilter?: string): Promise<PaymentRow[]>;
  listAiUsage(): Promise<AiUsageRow[]>;
  listWebhookEvents(): Promise<WebhookEventRow[]>;
}

export interface DataRepositories {
  auth: AuthRepository;
  profile: ProfileRepository;
  cvs: CvRepository;
  vault: VaultRepository;
  doctor: DoctorRepository;
  jobMatch: JobMatchRepository;
  payments: PaymentRepository;
  admin: AdminRepository;
}
