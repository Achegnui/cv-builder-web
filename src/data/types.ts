export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type RegionId = 'us' | 'uk' | 'german' | 'europass' | 'academic' | 'technical';
export type TemplateId = 'classic' | 'modern' | 'compact' | 'academic';
export type FontId =
  | 'inter'
  | 'arimo'
  | 'gelasio'
  | 'lora'
  | 'merriweather'
  | 'source-sans-3'
  | 'playfair-display';

export type PaperSize = 'A4' | 'Letter';
export type SpacingDensity = 'compact' | 'comfortable';

export interface CvStyleConfig {
  paperSize: PaperSize;
  accentColor: string;
  spacing: SpacingDensity;
  blackOnly: boolean;
}

export interface CvContentSelection {
  summaryIncluded: boolean;
  experienceIds: string[];
  educationIds: string[];
  skillIds: string[];
  projectIds: string[];
  certificationIds: string[];
  languageIds: string[];
  includePhoto: boolean;
  includeDob: boolean;
}

export type ProfileSectionType =
  | 'personal'
  | 'experience'
  | 'education'
  | 'skills'
  | 'projects'
  | 'certifications'
  | 'awards'
  | 'languages'
  | 'publications';

export interface ProfileRow {
  id: string;
  display_name: string | null;
  summary: string | null;
  language: string | null;
  photo_path: string | null;
  setup_done: boolean | null;
  tour_seen: boolean | null;
  defaults: Json | null;
  created_at: string;
  updated_at: string;
}

export interface ProfileItemRow {
  id: string;
  user_id: string;
  section: ProfileSectionType;
  sort_order: number | null;
  data: Record<string, Json | undefined>;
  created_at: string;
  updated_at: string;
}

export interface CvRow {
  id: string;
  user_id: string;
  name: string;
  region_id: RegionId | null;
  template_id: TemplateId | null;
  font_id: FontId | null;
  style: CvStyleConfig | null;
  content: CvContentSelection;
  created_at: string;
  updated_at: string;
}

export interface VaultFactRow {
  id: string;
  user_id: string;
  label: string;
  value: string | null;
  unit: string | null;
  context: string | null;
  verified: boolean | null;
  imported: boolean | null;
  created_at: string;
  updated_at: string;
}

export interface SavedJobRow {
  id: string;
  user_id: string;
  title: string;
  body: string;
  is_active: boolean | null;
  created_at: string;
  updated_at: string;
}

export interface EntitlementRow {
  id: string;
  user_id: string;
  source: string;
  reference: string | null;
  starts_at: string;
  expires_at: string;
  created_at: string;
  updated_at: string;
}

export type PaymentStatus = 'pending' | 'success' | 'failed' | 'expired';
export type PaymentProvider = 'mtn_momo' | 'orange_money';

export interface PaymentRow {
  id: string;
  user_id: string;
  amount_xaf: number;
  provider: PaymentProvider;
  phone_last4: string | null;
  provider_trans_id: string | null;
  reference: string | null;
  status: PaymentStatus;
  created_at: string;
  updated_at: string;
}

export interface AiUsageRow {
  id: string;
  user_id: string;
  day: string;
  kind: string;
  count: number;
  created_at: string;
  updated_at: string;
}

export interface WebhookEventRow {
  id: string;
  payload: Json | null;
  received_at: string;
}

export interface DoctorIssue {
  id: string;
  cvId: string;
  severity: 'warning' | 'error';
  code: string;
  title: string;
  summary: string;
  description: string;
  where: string;
  suggestion: string;
  resolved: boolean;
}

export interface JobMatchItem {
  requirement: string;
  evidence: string;
  status: 'strong' | 'partial' | 'gap';
}

export interface JobMatchReport {
  jobId: string;
  jobTitle: string;
  fitPercent: number;
  nextStep: string;
  worthApplying: string;
  items: JobMatchItem[];
}
