import type {
  CvRow,
  EntitlementRow,
  PaymentRow,
  ProfileItemRow,
  ProfileRow,
  SavedJobRow,
  VaultFactRow,
} from '../types';

export const DEMO_USER_ID = 'user-alex-001';

export const seedProfile: ProfileRow = {
  id: DEMO_USER_ID,
  display_name: 'Alex Morgan',
  summary:
    'Frontend developer with 2 years of experience building accessible React and Next.js web applications.',
  language: 'English',
  photo_path: null,
  setup_done: true,
  tour_seen: false,
  defaults: {
    email: 'alex@example.com',
    phone: '+237 670 00 45 67',
    location: 'Douala, Cameroon',
    website: 'portfolio.dev/alex',
  },
  created_at: '2026-11-12T09:00:00Z',
  updated_at: '2026-12-28T10:30:00Z',
};

export const seedProfileItems: ProfileItemRow[] = [
  {
    id: 'exp-1',
    user_id: DEMO_USER_ID,
    section: 'experience',
    sort_order: 1,
    data: {
      title: 'Software Developer',
      company: 'Horizon Digital',
      start: '2023-07',
      end: 'Present',
      bullets: [
        'Built a property portal in Next.js used by 500+ users.',
        'Cut initial page load time by 40% through image and bundle optimization.',
      ],
    },
    created_at: '2026-11-12T09:10:00Z',
    updated_at: '2026-12-20T14:00:00Z',
  },
  {
    id: 'exp-2',
    user_id: DEMO_USER_ID,
    section: 'experience',
    sort_order: 2,
    data: {
      title: 'Frontend Intern',
      company: 'Horizon Digital',
      start: 'Jul 2023',
      end: 'Dec 2023',
      bullets: ['Led 3 interns on UI component testing and accessibility checks.'],
    },
    created_at: '2026-11-12T09:15:00Z',
    updated_at: '2026-12-20T14:05:00Z',
  },
  {
    id: 'edu-1',
    user_id: DEMO_USER_ID,
    section: 'education',
    sort_order: 1,
    data: {
      degree: 'BSc Computer Science',
      school: 'University of Buea',
      classification: 'Second Class Honours (Upper Division)',
      gpa: '3.6 / 4.0',
      year: '2023',
    },
    created_at: '2026-11-12T09:20:00Z',
    updated_at: '2026-12-20T14:10:00Z',
  },
  {
    id: 'skill-1',
    user_id: DEMO_USER_ID,
    section: 'skills',
    sort_order: 1,
    data: { group: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'] },
    created_at: '2026-11-12T09:25:00Z',
    updated_at: '2026-12-20T14:15:00Z',
  },
  {
    id: 'skill-2',
    user_id: DEMO_USER_ID,
    section: 'skills',
    sort_order: 2,
    data: { group: 'Backend & Data', items: ['Supabase', 'PostgreSQL'] },
    created_at: '2026-11-12T09:26:00Z',
    updated_at: '2026-12-20T14:16:00Z',
  },
  {
    id: 'proj-1',
    user_id: DEMO_USER_ID,
    section: 'projects',
    sort_order: 1,
    data: {
      name: 'Property portal',
      stack: 'Next.js, Supabase',
      link: 'https://github.com/alex/property-portal',
      result: 'Used by 500+ monthly visitors with 40% faster load time.',
    },
    created_at: '2026-11-12T09:30:00Z',
    updated_at: '2026-12-20T14:20:00Z',
  },
];

export const seedVaultFacts: VaultFactRow[] = [
  {
    id: 'fact-1',
    user_id: DEMO_USER_ID,
    label: 'Monthly active users',
    value: '500',
    unit: 'users',
    context: 'Property portal',
    verified: true,
    imported: false,
    created_at: '2026-11-14T10:00:00Z',
    updated_at: '2026-11-14T10:00:00Z',
  },
  {
    id: 'fact-2',
    user_id: DEMO_USER_ID,
    label: 'Load time reduction',
    value: '40',
    unit: '%',
    context: 'Property portal',
    verified: true,
    imported: false,
    created_at: '2026-11-14T10:05:00Z',
    updated_at: '2026-11-14T10:05:00Z',
  },
  {
    id: 'fact-3',
    user_id: DEMO_USER_ID,
    label: 'Team size mentored',
    value: '3',
    unit: 'interns',
    context: 'Software Developer',
    verified: true,
    imported: true,
    created_at: '2026-11-15T11:00:00Z',
    updated_at: '2026-11-15T11:00:00Z',
  },
];

export const seedCvs: CvRow[] = [
  {
    id: 'cv-1',
    user_id: DEMO_USER_ID,
    name: 'Remote junior dev',
    region_id: 'us',
    template_id: 'classic',
    font_id: 'inter',
    style: {
      paperSize: 'Letter',
      accentColor: '#0E6B5C',
      spacing: 'comfortable',
      blackOnly: false,
    },
    content: {
      summaryIncluded: true,
      experienceIds: ['exp-1', 'exp-2'],
      educationIds: ['edu-1'],
      skillIds: ['skill-1', 'skill-2'],
      projectIds: ['proj-1'],
      certificationIds: [],
      languageIds: [],
      includePhoto: false,
      includeDob: false,
    },
    created_at: '2026-12-01T08:00:00Z',
    updated_at: '2026-12-29T16:00:00Z',
  },
  {
    id: 'cv-2',
    user_id: DEMO_USER_ID,
    name: 'Masters application',
    region_id: 'academic',
    template_id: 'academic',
    font_id: 'gelasio',
    style: {
      paperSize: 'A4',
      accentColor: '#0A4F43',
      spacing: 'comfortable',
      blackOnly: true,
    },
    content: {
      summaryIncluded: true,
      experienceIds: ['exp-1'],
      educationIds: ['edu-1'],
      skillIds: ['skill-1'],
      projectIds: ['proj-1'],
      certificationIds: [],
      languageIds: [],
      includePhoto: false,
      includeDob: false,
    },
    created_at: '2026-12-10T08:00:00Z',
    updated_at: '2026-12-27T12:00:00Z',
  },
];

export const seedSavedJobs: SavedJobRow[] = [
  {
    id: 'job-1',
    user_id: DEMO_USER_ID,
    title: 'Frontend Developer, Remote',
    body: 'Looking for a Frontend Developer skilled in React, Next.js, TypeScript, automated testing, and basic AWS deployment with 2 years experience.',
    is_active: true,
    created_at: '2026-12-20T09:00:00Z',
    updated_at: '2026-12-20T09:00:00Z',
  },
];

export const seedPayments: PaymentRow[] = [
  {
    id: 'pay-1',
    user_id: DEMO_USER_ID,
    amount_xaf: 1000,
    provider: 'mtn_momo',
    phone_last4: '4567',
    provider_trans_id: 'FAP-20261205-991',
    reference: 'CVB-PASS-8421',
    status: 'success',
    created_at: '2026-12-05T10:15:00Z',
    updated_at: '2026-12-05T10:16:00Z',
  },
];

export const seedEntitlements: EntitlementRow[] = [
  {
    id: 'ent-1',
    user_id: DEMO_USER_ID,
    source: 'fapshi',
    reference: 'CVB-PASS-8421',
    starts_at: '2026-12-05T10:16:00Z',
    expires_at: '2027-01-04T10:16:00Z',
    created_at: '2026-12-05T10:16:00Z',
    updated_at: '2026-12-05T10:16:00Z',
  },
];
