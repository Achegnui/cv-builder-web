'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { mockRepositories } from '@/data/mock';
import { DEMO_USER_ID } from '@/data/mock/seed';
import type {
  CvRow,
  DoctorIssue,
  EntitlementRow,
  JobMatchReport,
  PaymentProvider,
  PaymentRow,
  ProfileItemRow,
  ProfileRow,
  ProfileSectionType,
  RegionId,
  SavedJobRow,
  TemplateId,
  VaultFactRow,
} from '@/data/types';

interface AppDataContextValue {
  loading: boolean;
  profile: ProfileRow | null;
  items: ProfileItemRow[];
  cvs: CvRow[];
  facts: VaultFactRow[];
  jobs: SavedJobRow[];
  entitlement: EntitlementRow | null;
  payments: PaymentRow[];
  doctorScore: number;
  doctorIssues: DoctorIssue[];
  activeMatchReport: JobMatchReport | null;
  showTour: boolean;
  setShowTour: (v: boolean) => void;
  updateProfile: (patch: Partial<ProfileRow>) => Promise<void>;
  upsertProfileItem: (
    item: Omit<ProfileItemRow, 'id' | 'created_at' | 'updated_at' | 'user_id'> & { id?: string }
  ) => Promise<void>;
  deleteProfileItem: (itemId: string) => Promise<void>;
  createCv: (name: string, region: RegionId, template: TemplateId) => Promise<CvRow>;
  updateCv: (cvId: string, patch: Partial<CvRow>) => Promise<void>;
  duplicateCv: (cvId: string) => Promise<void>;
  deleteCv: (cvId: string) => Promise<void>;
  addVaultFact: (fact: {
    label: string;
    value: string | null;
    unit: string | null;
    context: string | null;
    verified: boolean;
    imported?: boolean;
  }) => Promise<void>;
  toggleVerifyFact: (factId: string, verified: boolean) => Promise<void>;
  deleteVaultFact: (factId: string) => Promise<void>;
  resolveDoctorIssue: (issueId: string) => Promise<void>;
  saveAndAnalyzeJob: (title: string, body: string) => Promise<void>;
  startCheckout: (provider: PaymentProvider, phoneNumber: string) => Promise<PaymentRow>;
  completeCheckout: (paymentId: string) => Promise<PaymentRow>;
  refreshAll: () => Promise<void>;
}

const AppDataContext = createContext<AppDataContextValue | undefined>(undefined);

export function AppDataProvider({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState<ProfileRow | null>(null);
  const [items, setItems] = useState<ProfileItemRow[]>([]);
  const [cvs, setCvs] = useState<CvRow[]>([]);
  const [facts, setFacts] = useState<VaultFactRow[]>([]);
  const [jobs, setJobs] = useState<SavedJobRow[]>([]);
  const [entitlement, setEntitlement] = useState<EntitlementRow | null>(null);
  const [payments, setPayments] = useState<PaymentRow[]>([]);
  const [doctorScore, setDoctorScore] = useState(82);
  const [doctorIssues, setDoctorIssues] = useState<DoctorIssue[]>([]);
  const [activeMatchReport, setActiveMatchReport] = useState<JobMatchReport | null>(null);
  const [showTour, setShowTour] = useState(false);

  const refreshAll = useCallback(async () => {
    setLoading(true);
    try {
      const [p, it, cvList, factList, jobList, ent, payList] = await Promise.all([
        mockRepositories.profile.getProfile(DEMO_USER_ID),
        mockRepositories.profile.listItems(DEMO_USER_ID),
        mockRepositories.cvs.listCvs(DEMO_USER_ID),
        mockRepositories.vault.listFacts(DEMO_USER_ID),
        mockRepositories.jobMatch.listSavedJobs(DEMO_USER_ID),
        mockRepositories.payments.getActiveEntitlement(DEMO_USER_ID),
        mockRepositories.payments.listPayments(DEMO_USER_ID),
      ]);
      setProfile(p);
      setItems(it);
      setCvs(cvList);
      setFacts(factList);
      setJobs(jobList);
      setEntitlement(ent);
      setPayments(payList);

      if (cvList[0]) {
        const doc = await mockRepositories.doctor.analyzeCv(cvList[0].id);
        setDoctorScore(doc.score);
        setDoctorIssues(doc.issues);
      }
      const activeJob = jobList.find((j) => j.is_active) ?? jobList[0];
      if (activeJob) {
        const report = await mockRepositories.jobMatch.getMatchReport(DEMO_USER_ID, activeJob.id);
        setActiveMatchReport(report);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshAll();
  }, [refreshAll]);

  const updateProfile = useCallback(async (patch: Partial<ProfileRow>) => {
    const updated = await mockRepositories.profile.updateProfile(DEMO_USER_ID, patch);
    setProfile(updated);
  }, []);

  const upsertProfileItem = useCallback(
    async (
      item: Omit<ProfileItemRow, 'id' | 'created_at' | 'updated_at' | 'user_id'> & {
        id?: string;
        section: ProfileSectionType;
      }
    ) => {
      await mockRepositories.profile.upsertItem(DEMO_USER_ID, item);
      const next = await mockRepositories.profile.listItems(DEMO_USER_ID);
      setItems(next);
    },
    []
  );

  const deleteProfileItem = useCallback(async (itemId: string) => {
    await mockRepositories.profile.deleteItem(DEMO_USER_ID, itemId);
    setItems((prev) => prev.filter((i) => i.id !== itemId));
  }, []);

  const createCv = useCallback(
    async (name: string, region_id: RegionId, template_id: TemplateId) => {
      const created = await mockRepositories.cvs.createCv({
        user_id: DEMO_USER_ID,
        name,
        region_id,
        template_id,
      });
      setCvs((prev) => [created, ...prev]);
      return created;
    },
    []
  );

  const updateCv = useCallback(async (cvId: string, patch: Partial<CvRow>) => {
    const updated = await mockRepositories.cvs.updateCv(cvId, patch);
    setCvs((prev) => prev.map((c) => (c.id === cvId ? updated : c)));
  }, []);

  const duplicateCv = useCallback(async (cvId: string) => {
    const copy = await mockRepositories.cvs.duplicateCv(cvId);
    setCvs((prev) => [copy, ...prev]);
  }, []);

  const deleteCv = useCallback(async (cvId: string) => {
    await mockRepositories.cvs.deleteCv(cvId);
    setCvs((prev) => prev.filter((c) => c.id !== cvId));
  }, []);

  const addVaultFact = useCallback(
    async (fact: {
      label: string;
      value: string | null;
      unit: string | null;
      context: string | null;
      verified: boolean;
      imported?: boolean;
    }) => {
      const created = await mockRepositories.vault.addFact(DEMO_USER_ID, {
        ...fact,
        imported: fact.imported ?? false,
      });
      setFacts((prev) => [created, ...prev]);
    },
    []
  );

  const toggleVerifyFact = useCallback(async (factId: string, verified: boolean) => {
    const updated = await mockRepositories.vault.updateFact(factId, { verified });
    setFacts((prev) => prev.map((f) => (f.id === factId ? updated : f)));
  }, []);

  const deleteVaultFact = useCallback(async (factId: string) => {
    await mockRepositories.vault.deleteFact(factId);
    setFacts((prev) => prev.filter((f) => f.id !== factId));
  }, []);

  const resolveDoctorIssue = useCallback(async (issueId: string) => {
    await mockRepositories.doctor.resolveIssue(issueId);
    setDoctorIssues((prev) =>
      prev.map((iss) => (iss.id === issueId ? { ...iss, resolved: true } : iss))
    );
    setDoctorScore((prev) => Math.min(100, prev + 9));
  }, []);

  const saveAndAnalyzeJob = useCallback(async (title: string, body: string) => {
    const saved = await mockRepositories.jobMatch.saveJob(DEMO_USER_ID, title, body);
    setJobs((prev) => [saved, ...prev.map((j) => ({ ...j, is_active: false }))]);
    const report = await mockRepositories.jobMatch.getMatchReport(DEMO_USER_ID, saved.id);
    setActiveMatchReport(report);
  }, []);

  const startCheckout = useCallback(async (provider: PaymentProvider, phoneNumber: string) => {
    const pay = await mockRepositories.payments.initiateMobileMoneyPayment({
      userId: DEMO_USER_ID,
      provider,
      phoneNumber,
    });
    setPayments((prev) => [pay, ...prev]);
    return pay;
  }, []);

  const completeCheckout = useCallback(async (paymentId: string) => {
    const updated = await mockRepositories.payments.pollPaymentStatus(paymentId);
    setPayments((prev) => prev.map((p) => (p.id === paymentId ? updated : p)));
    const ent = await mockRepositories.payments.getActiveEntitlement(DEMO_USER_ID);
    setEntitlement(ent);
    return updated;
  }, []);

  return (
    <AppDataContext.Provider
      value={{
        loading,
        profile,
        items,
        cvs,
        facts,
        jobs,
        entitlement,
        payments,
        doctorScore,
        doctorIssues,
        activeMatchReport,
        showTour,
        setShowTour,
        updateProfile,
        upsertProfileItem,
        deleteProfileItem,
        createCv,
        updateCv,
        duplicateCv,
        deleteCv,
        addVaultFact,
        toggleVerifyFact,
        deleteVaultFact,
        resolveDoctorIssue,
        saveAndAnalyzeJob,
        startCheckout,
        completeCheckout,
        refreshAll,
      }}
    >
      {children}
    </AppDataContext.Provider>
  );
}

export function useAppData(): AppDataContextValue {
  const ctx = useContext(AppDataContext);
  if (!ctx) {
    throw new Error('useAppData must be used within an AppDataProvider');
  }
  return ctx;
}
