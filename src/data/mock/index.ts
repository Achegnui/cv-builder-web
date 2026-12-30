import type { DataRepositories } from '../repositories';
import {
  DEMO_USER_ID,
  seedCvs,
  seedEntitlements,
  seedPayments,
  seedProfile,
  seedProfileItems,
  seedSavedJobs,
  seedVaultFacts,
} from './seed';
import type {
  CvRow,
  PaymentRow,
  ProfileItemRow,
  ProfileRow,
  SavedJobRow,
  VaultFactRow,
} from '../types';

let profileState: ProfileRow = { ...seedProfile };
let itemsState: ProfileItemRow[] = [...seedProfileItems];
let cvsState: CvRow[] = [...seedCvs];
let vaultState: VaultFactRow[] = [...seedVaultFacts];
let jobsState: SavedJobRow[] = [...seedSavedJobs];
let paymentsState: PaymentRow[] = [...seedPayments];
let entitlementsState = [...seedEntitlements];

export const mockRepositories: DataRepositories = {
  auth: {
    async getSession() {
      return {
        userId: DEMO_USER_ID,
        email: 'alex@example.com',
        displayName: profileState.display_name ?? 'Alex Morgan',
        emailVerified: true,
      };
    },
    async signUp({ fullName, email }) {
      profileState = { ...profileState, display_name: fullName };
      return {
        userId: DEMO_USER_ID,
        email,
        displayName: fullName,
        emailVerified: false,
      };
    },
    async verifyEmailCode(_email, code) {
      return code.trim().length === 6 && /^\d{6}$/.test(code.trim());
    },
    async logIn(email) {
      return {
        userId: DEMO_USER_ID,
        email,
        displayName: profileState.display_name ?? 'Alex Morgan',
        emailVerified: true,
      };
    },
    async requestPasswordReset() {
      return;
    },
    async resetPassword(_email, code) {
      return code.trim().length === 6 && /^\d{6}$/.test(code.trim());
    },
    async logOut() {
      return;
    },
  },
  profile: {
    async getProfile() {
      return { ...profileState };
    },
    async updateProfile(_userId, patch) {
      profileState = {
        ...profileState,
        ...patch,
        updated_at: new Date().toISOString(),
      };
      return { ...profileState };
    },
    async listItems(_userId, section) {
      return itemsState.filter((item) => !section || item.section === section);
    },
    async upsertItem(userId, item) {
      const now = new Date().toISOString();
      const existingIndex = item.id ? itemsState.findIndex((x) => x.id === item.id) : -1;
      if (existingIndex >= 0) {
        const updated: ProfileItemRow = {
          ...itemsState[existingIndex],
          ...item,
          updated_at: now,
        };
        itemsState[existingIndex] = updated;
        return updated;
      }
      const created: ProfileItemRow = {
        id: item.id ?? `item-${Date.now()}`,
        user_id: userId,
        section: item.section,
        sort_order: item.sort_order ?? itemsState.length + 1,
        data: item.data,
        created_at: now,
        updated_at: now,
      };
      itemsState = [...itemsState, created];
      return created;
    },
    async deleteItem(_userId, itemId) {
      itemsState = itemsState.filter((item) => item.id !== itemId);
    },
  },
  cvs: {
    async listCvs() {
      return [...cvsState];
    },
    async getCv(cvId) {
      return cvsState.find((cv) => cv.id === cvId) ?? null;
    },
    async createCv(input) {
      const now = new Date().toISOString();
      const created: CvRow = {
        id: `cv-${Date.now()}`,
        user_id: input.user_id,
        name: input.name,
        region_id: input.region_id,
        template_id: input.template_id,
        font_id: 'inter',
        style: {
          paperSize: input.region_id === 'us' ? 'Letter' : 'A4',
          accentColor: '#0E6B5C',
          spacing: 'comfortable',
          blackOnly: false,
        },
        content: {
          summaryIncluded: true,
          experienceIds: itemsState.filter((i) => i.section === 'experience').map((i) => i.id),
          educationIds: itemsState.filter((i) => i.section === 'education').map((i) => i.id),
          skillIds: itemsState.filter((i) => i.section === 'skills').map((i) => i.id),
          projectIds: itemsState.filter((i) => i.section === 'projects').map((i) => i.id),
          certificationIds: [],
          languageIds: [],
          includePhoto: input.region_id === 'german' || input.region_id === 'europass',
          includeDob: false,
        },
        created_at: now,
        updated_at: now,
      };
      cvsState = [created, ...cvsState];
      return created;
    },
    async updateCv(cvId, patch) {
      const idx = cvsState.findIndex((c) => c.id === cvId);
      if (idx < 0) throw new Error('CV not found');
      const updated: CvRow = {
        ...cvsState[idx],
        ...patch,
        updated_at: new Date().toISOString(),
      };
      cvsState[idx] = updated;
      return updated;
    },
    async duplicateCv(cvId) {
      const source = cvsState.find((c) => c.id === cvId);
      if (!source) throw new Error('CV not found');
      const now = new Date().toISOString();
      const copy: CvRow = {
        ...source,
        id: `cv-${Date.now()}`,
        name: `${source.name} (Copy)`,
        created_at: now,
        updated_at: now,
      };
      cvsState = [copy, ...cvsState];
      return copy;
    },
    async deleteCv(cvId) {
      cvsState = cvsState.filter((c) => c.id !== cvId);
    },
  },
  vault: {
    async listFacts() {
      return [...vaultState];
    },
    async addFact(userId, fact) {
      const now = new Date().toISOString();
      const created: VaultFactRow = {
        id: `fact-${Date.now()}`,
        user_id: userId,
        ...fact,
        created_at: now,
        updated_at: now,
      };
      vaultState = [created, ...vaultState];
      return created;
    },
    async updateFact(factId, patch) {
      const idx = vaultState.findIndex((f) => f.id === factId);
      if (idx < 0) throw new Error('Fact not found');
      const updated: VaultFactRow = {
        ...vaultState[idx],
        ...patch,
        updated_at: new Date().toISOString(),
      };
      vaultState[idx] = updated;
      return updated;
    },
    async deleteFact(factId) {
      vaultState = vaultState.filter((f) => f.id !== factId);
    },
  },
  doctor: {
    async analyzeCv(cvId) {
      return {
        score: 82,
        issues: [
          {
            id: 'issue-1',
            cvId,
            severity: 'warning',
            code: 'DUPLICATE_COMPANY',
            title: 'Duplicate entry',
            summary: 'Same company listed twice',
            description:
              'Horizon Digital appears twice with overlapping dates. Merge or clarify progression if you stayed at the same company.',
            where: 'Experience: Software Developer (2023-07 to Present) and Frontend Intern (Jul 2023)',
            suggestion: 'Merge into one role or label progression clearly.',
            resolved: false,
          },
          {
            id: 'issue-2',
            cvId,
            severity: 'warning',
            code: 'MIXED_DATES',
            title: 'Mixed date formats',
            summary: '2023-07 and Jul 2023',
            description: 'Using consistent date formatting makes your timeline easier to scan.',
            where: 'Experience section',
            suggestion: 'Standardize all dates to MMM YYYY or YYYY-MM.',
            resolved: false,
          },
        ],
      };
    },
    async resolveIssue() {
      return;
    },
  },
  jobMatch: {
    async listSavedJobs() {
      return [...jobsState];
    },
    async saveJob(userId, title, body) {
      const now = new Date().toISOString();
      const created: SavedJobRow = {
        id: `job-${Date.now()}`,
        user_id: userId,
        title,
        body,
        is_active: true,
        created_at: now,
        updated_at: now,
      };
      jobsState = jobsState.map((j) => ({ ...j, is_active: false }));
      jobsState = [created, ...jobsState];
      return created;
    },
    async activateJob(_userId, jobId) {
      jobsState = jobsState.map((j) => ({ ...j, is_active: j.id === jobId }));
    },
    async getMatchReport(_userId, jobId) {
      const job = jobsState.find((j) => j.id === jobId) ?? jobsState[0];
      return {
        jobId: job.id,
        jobTitle: job.title,
        fitPercent: 72,
        nextStep: 'Add a short AWS course to your profile, only if you complete it.',
        worthApplying: 'Yes. You match the core skills. Be ready to explain the AWS gap.',
        items: [
          { requirement: 'React and Next.js', evidence: '2 projects, 1 role', status: 'strong' },
          { requirement: 'TypeScript', evidence: 'Listed in skills', status: 'strong' },
          { requirement: 'Testing', evidence: '1 role mentions it', status: 'partial' },
          { requirement: 'AWS', evidence: 'Nothing in your profile or vault', status: 'gap' },
        ],
      };
    },
  },
  payments: {
    async getActiveEntitlement() {
      return entitlementsState[0] ?? null;
    },
    async listPayments() {
      return [...paymentsState];
    },
    async initiateMobileMoneyPayment({ userId, provider, phoneNumber }) {
      const now = new Date().toISOString();
      const cleanDigits = phoneNumber.replace(/\D/g, '');
      const last4 = cleanDigits.slice(-4) || '0000';
      const created: PaymentRow = {
        id: `pay-${Date.now()}`,
        user_id: userId,
        amount_xaf: 1000,
        provider,
        phone_last4: last4,
        provider_trans_id: `FAP-${Date.now()}`,
        reference: `CVB-PASS-${Math.floor(1000 + Math.random() * 9000)}`,
        status: 'pending',
        created_at: now,
        updated_at: now,
      };
      paymentsState = [created, ...paymentsState];
      return created;
    },
    async pollPaymentStatus(paymentId) {
      const idx = paymentsState.findIndex((p) => p.id === paymentId);
      if (idx < 0) throw new Error('Payment not found');
      const updated: PaymentRow = {
        ...paymentsState[idx],
        status: 'success',
        updated_at: new Date().toISOString(),
      };
      paymentsState[idx] = updated;
      const now = new Date();
      const expires = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);
      entitlementsState = [
        {
          id: `ent-${Date.now()}`,
          user_id: updated.user_id,
          source: 'fapshi',
          reference: updated.reference,
          starts_at: now.toISOString(),
          expires_at: expires.toISOString(),
          created_at: now.toISOString(),
          updated_at: now.toISOString(),
        },
        ...entitlementsState,
      ];
      return updated;
    },
  },
  admin: {
    async getKpis(rangeDays) {
      const scale = rangeDays === 7 ? 0.35 : rangeDays === 30 ? 1 : 2.4;
      return {
        totalUsers: Math.round(1420 * scale),
        newSignups: Math.round(184 * scale),
        activePasses: Math.round(216 * scale),
        revenueXaf: Math.round(216000 * scale),
        paymentSuccessRate: 93.4,
        cvsCreated: Math.round(2680 * scale),
        exportsCount: Math.round(940 * scale),
        aiCalls: Math.round(4120 * scale),
      };
    },
    async getChartSeries(rangeDays) {
      const points = rangeDays === 7 ? 7 : rangeDays === 30 ? 10 : 12;
      return Array.from({ length: points }, (_, i) => ({
        date: `Day ${i + 1}`,
        signups: 12 + ((i * 7) % 18),
        revenueXaf: (4 + (i % 6)) * 1000,
        exportsCount: 22 + ((i * 9) % 25),
        aiCalls: 90 + ((i * 23) % 80),
      }));
    },
    async listUsers() {
      return [
        {
          id: 'u-101',
          initials: 'AM',
          language: 'English',
          setupDone: true,
          hasActivePass: true,
          cvCount: 3,
          createdAt: '2026-12-12',
        },
        {
          id: 'u-102',
          initials: 'FN',
          language: 'Français',
          setupDone: true,
          hasActivePass: false,
          cvCount: 2,
          createdAt: '2026-12-19',
        },
        {
          id: 'u-103',
          initials: 'JK',
          language: 'English',
          setupDone: false,
          hasActivePass: false,
          cvCount: 1,
          createdAt: '2026-12-26',
        },
      ];
    },
    async listPayments(statusFilter) {
      const demoPayments: PaymentRow[] = [
        ...paymentsState,
        {
          id: 'pay-2',
          user_id: 'u-102',
          amount_xaf: 1000,
          provider: 'orange_money',
          phone_last4: '8812',
          provider_trans_id: 'FAP-20261224-112',
          reference: 'CVB-PASS-3310',
          status: 'failed',
          created_at: '2026-12-24T11:20:00Z',
          updated_at: '2026-12-24T11:23:00Z',
        },
        {
          id: 'pay-3',
          user_id: 'u-103',
          amount_xaf: 1000,
          provider: 'mtn_momo',
          phone_last4: '2290',
          provider_trans_id: 'FAP-20261228-405',
          reference: 'CVB-PASS-7741',
          status: 'pending',
          created_at: '2026-12-28T15:40:00Z',
          updated_at: '2026-12-28T15:40:00Z',
        },
      ];
      return statusFilter && statusFilter !== 'all'
        ? demoPayments.filter((p) => p.status === statusFilter)
        : demoPayments;
    },
    async listAiUsage() {
      return [
        {
          id: 'ai-1',
          user_id: 'u-101',
          day: '2026-12-29',
          kind: 'summary_draft',
          count: 3,
          created_at: '2026-12-29T08:00:00Z',
          updated_at: '2026-12-29T08:00:00Z',
        },
        {
          id: 'ai-2',
          user_id: 'u-102',
          day: '2026-12-29',
          kind: 'job_match',
          count: 5,
          created_at: '2026-12-29T09:15:00Z',
          updated_at: '2026-12-29T09:15:00Z',
        },
      ];
    },
    async listWebhookEvents() {
      return [
        {
          id: 'evt-fapshi-991',
          payload: { event: 'payment.success', amount_xaf: 1000, phone_last4: '4567' },
          received_at: '2026-12-29T10:16:02Z',
        },
        {
          id: 'evt-fapshi-112',
          payload: { event: 'payment.failed', amount_xaf: 1000, phone_last4: '8812' },
          received_at: '2026-12-24T11:23:05Z',
        },
      ];
    },
  },
};
