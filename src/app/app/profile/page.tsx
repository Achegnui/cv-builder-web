'use client';

import React, { useState } from 'react';
import { ArrowDown, ArrowUp, Plus, Sparkles, Trash2, Upload, X } from 'lucide-react';
import { AppShell } from '@/components/app/AppShell';
import { useAppData } from '@/components/app/AppDataProvider';
import { useLanguage } from '@/i18n/LanguageProvider';
import { appMessages } from '@/i18n/appMessages';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { PageTransition } from '@/components/motion/MotionPrimitives';

type ProfileTab =
  | 'personal'
  | 'summary'
  | 'experience'
  | 'education'
  | 'skills'
  | 'projects'
  | 'more';

export default function ProfilePage() {
  const { language } = useLanguage();
  const m = appMessages[language].profile;
  const { profile, items, facts, updateProfile, upsertProfileItem, deleteProfileItem, addVaultFact } =
    useAppData();

  const defaults = (profile?.defaults ?? {}) as Record<string, string | undefined>;
  const [tab, setTab] = useState<ProfileTab>('personal');
  const [savedNotice, setSavedNotice] = useState('');
  const [importOpen, setImportOpen] = useState(false);

  // Personal Info state
  const [displayName, setDisplayName] = useState(profile?.display_name ?? 'Alex Morgan');
  const [email, setEmail] = useState(defaults.email ?? 'alex@example.com');
  const [phone, setPhone] = useState(defaults.phone ?? '+237 670 00 45 67');
  const [location, setLocation] = useState(defaults.location ?? 'Douala, Cameroon');
  const [website, setWebsite] = useState(defaults.website ?? 'portfolio.dev/alex');

  // Summary state
  const [summaryText, setSummaryText] = useState(profile?.summary ?? '');

  // New Experience form
  const [roleTitle, setRoleTitle] = useState('');
  const [roleCompany, setRoleCompany] = useState('');
  const [roleStart, setRoleStart] = useState('');
  const [roleEnd, setRoleEnd] = useState('');
  const [roleBullet, setRoleBullet] = useState('');

  // Education state (first entry)
  const eduItem = items.find((i) => i.section === 'education');
  const [degree, setDegree] = useState(String(eduItem?.data.degree ?? 'BSc Computer Science'));
  const [school, setSchool] = useState(String(eduItem?.data.school ?? 'University of Buea'));
  const [classification, setClassification] = useState(
    String(eduItem?.data.classification ?? 'Second Class Honours (Upper Division)')
  );
  const [gpa, setGpa] = useState(String(eduItem?.data.gpa ?? '3.6 / 4.0'));

  // Skill add
  const [newSkill, setNewSkill] = useState('');

  // Project add
  const [projName, setProjName] = useState('');
  const [projStack, setProjStack] = useState('');
  const [projResult, setProjResult] = useState('');

  const experiences = items.filter((i) => i.section === 'experience');
  const skillGroups = items.filter((i) => i.section === 'skills');
  const projects = items.filter((i) => i.section === 'projects');

  const completionChecks = [
    Boolean(displayName && email),
    Boolean(summaryText),
    experiences.length > 0,
    Boolean(degree && school),
    skillGroups.length > 0,
    projects.length > 0,
  ];
  const completionPct = Math.round(
    (completionChecks.filter(Boolean).length / completionChecks.length) * 100
  );

  function notifySaved() {
    setSavedNotice(m.savedNotice);
    setTimeout(() => setSavedNotice(''), 2500);
  }

  async function handleSavePersonal(e: React.FormEvent) {
    e.preventDefault();
    await updateProfile({
      display_name: displayName,
      defaults: { email, phone, location, website },
    });
    notifySaved();
  }

  async function handleSaveSummary(e: React.FormEvent) {
    e.preventDefault();
    await updateProfile({ summary: summaryText });
    notifySaved();
  }

  function handleDraftFromFacts() {
    const verifiedFacts = facts.filter((f) => f.verified);
    if (verifiedFacts.length === 0) return;
    const summaryParts = verifiedFacts
      .slice(0, 3)
      .map((f) => `${f.label}: ${f.value ?? ''} ${f.unit ?? ''}`.trim());
    setSummaryText(
      `Frontend developer with proven delivery across ${summaryParts.join('; ')}.`
    );
  }

  async function handleAddRole(e: React.FormEvent) {
    e.preventDefault();
    if (!roleTitle.trim() || !roleCompany.trim()) return;
    await upsertProfileItem({
      section: 'experience',
      sort_order: experiences.length + 1,
      data: {
        title: roleTitle.trim(),
        company: roleCompany.trim(),
        start: roleStart.trim() || '2024-01',
        end: roleEnd.trim() || 'Present',
        bullets: roleBullet.trim() ? [roleBullet.trim()] : [],
      },
    });
    setRoleTitle('');
    setRoleCompany('');
    setRoleStart('');
    setRoleEnd('');
    setRoleBullet('');
    notifySaved();
  }

  async function handleSaveEducation(e: React.FormEvent) {
    e.preventDefault();
    await upsertProfileItem({
      id: eduItem?.id,
      section: 'education',
      sort_order: 1,
      data: { degree, school, classification, gpa, year: '2023' },
    });
    notifySaved();
  }

  async function handleAddSkill(e: React.FormEvent) {
    e.preventDefault();
    if (!newSkill.trim()) return;
    const firstGroup = skillGroups[0];
    const currentItems = Array.isArray(firstGroup?.data.items)
      ? firstGroup.data.items.map(String)
      : [];
    await upsertProfileItem({
      id: firstGroup?.id,
      section: 'skills',
      sort_order: 1,
      data: {
        group: String(firstGroup?.data.group ?? 'Frontend'),
        items: [...currentItems, newSkill.trim()],
      },
    });
    setNewSkill('');
    notifySaved();
  }

  async function handleAddProject(e: React.FormEvent) {
    e.preventDefault();
    if (!projName.trim()) return;
    await upsertProfileItem({
      section: 'projects',
      sort_order: projects.length + 1,
      data: {
        name: projName.trim(),
        stack: projStack.trim() || 'Next.js',
        link: '',
        result: projResult.trim() || 'Verified project outcome.',
      },
    });
    setProjName('');
    setProjStack('');
    setProjResult('');
    notifySaved();
  }

  return (
    <AppShell>
      <PageTransition className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-heading text-2xl font-bold text-ink sm:text-3xl">{m.title}</h1>
            <p className="mt-1 text-sm font-semibold text-teal-text">
              {completionPct}
              {m.completeSuffix}
            </p>
          </div>
          <Button size="sm" variant="outline" onClick={() => setImportOpen(true)}>
            <Upload className="h-4 w-4" aria-hidden="true" />
            <span>{m.importCv}</span>
          </Button>
        </div>

        <div className="h-2.5 w-full overflow-hidden rounded-full bg-mint">
          <div
            className="h-full rounded-full bg-primary transition-all duration-300"
            style={{ width: `${completionPct}%` }}
          />
        </div>

        {/* Section Tabs */}
        <div className="flex flex-wrap gap-2">
          {(
            [
              ['personal', m.personalInfo],
              ['summary', m.summary],
              ['experience', m.experience],
              ['education', m.education],
              ['skills', m.skills],
              ['projects', m.projects],
              ['more', m.moreSections],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setTab(key)}
              className={`rounded-full px-4 py-2 text-xs font-semibold cursor-pointer ${
                tab === key
                  ? 'bg-primary text-white'
                  : 'border border-card-border bg-card text-muted hover:text-ink'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {savedNotice && (
          <p className="rounded-xl bg-success-surface px-4 py-2.5 text-xs font-semibold text-teal-text">
            {savedNotice}
          </p>
        )}

        {tab === 'personal' && (
          <Card>
            <form onSubmit={handleSavePersonal} className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-muted">Full name</label>
                <input
                  type="text"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="mt-1 w-full rounded-[14px] border border-input-border bg-page px-4 py-2.5 text-sm text-ink"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-muted">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1 w-full rounded-[14px] border border-input-border bg-page px-4 py-2.5 text-sm text-ink"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-muted">Phone</label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="mt-1 w-full rounded-[14px] border border-input-border bg-page px-4 py-2.5 text-sm text-ink"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-muted">Location</label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="mt-1 w-full rounded-[14px] border border-input-border bg-page px-4 py-2.5 text-sm text-ink"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-muted">LinkedIn or portfolio</label>
                <input
                  type="text"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  className="mt-1 w-full rounded-[14px] border border-input-border bg-page px-4 py-2.5 text-sm text-ink"
                />
              </div>
              <div className="sm:col-span-2">
                <Button type="submit" size="sm">
                  {m.save}
                </Button>
              </div>
            </form>
          </Card>
        )}

        {tab === 'summary' && (
          <Card>
            <form onSubmit={handleSaveSummary} className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs text-muted">{m.draftHint}</p>
                <Button type="button" size="sm" variant="secondary" onClick={handleDraftFromFacts}>
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{m.draftFromFacts}</span>
                </Button>
              </div>
              <textarea
                rows={4}
                value={summaryText}
                onChange={(e) => setSummaryText(e.target.value)}
                className="w-full rounded-[14px] border border-input-border bg-page p-4 text-sm text-ink"
              />
              <Button type="submit" size="sm">
                {m.save}
              </Button>
            </form>
          </Card>
        )}

        {tab === 'experience' && (
          <div className="space-y-4">
            {experiences.map((exp, idx) => (
              <Card key={exp.id} className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="font-heading text-base font-bold text-ink">
                    {String(exp.data.title ?? '')} · {String(exp.data.company ?? '')}
                  </h2>
                  <p className="text-xs text-muted">
                    {String(exp.data.start ?? '')} – {String(exp.data.end ?? '')}
                  </p>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    aria-label="Move up"
                    disabled={idx === 0}
                    className="rounded-lg p-1.5 text-muted hover:bg-mint/60 disabled:opacity-30 cursor-pointer"
                  >
                    <ArrowUp className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Move down"
                    disabled={idx === experiences.length - 1}
                    className="rounded-lg p-1.5 text-muted hover:bg-mint/60 disabled:opacity-30 cursor-pointer"
                  >
                    <ArrowDown className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Delete role"
                    onClick={() => void deleteProfileItem(exp.id)}
                    className="rounded-lg p-1.5 text-alert-accent hover:bg-alert-surface cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </Card>
            ))}

            <Card>
              <h3 className="font-heading text-base font-bold text-ink">{m.addRole}</h3>
              <form onSubmit={handleAddRole} className="mt-4 grid gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  placeholder="Job title"
                  value={roleTitle}
                  onChange={(e) => setRoleTitle(e.target.value)}
                  className="rounded-[14px] border border-input-border bg-page px-3.5 py-2.5 text-sm text-ink"
                />
                <input
                  type="text"
                  placeholder="Company"
                  value={roleCompany}
                  onChange={(e) => setRoleCompany(e.target.value)}
                  className="rounded-[14px] border border-input-border bg-page px-3.5 py-2.5 text-sm text-ink"
                />
                <input
                  type="text"
                  placeholder="Start (e.g. 2024-01)"
                  value={roleStart}
                  onChange={(e) => setRoleStart(e.target.value)}
                  className="rounded-[14px] border border-input-border bg-page px-3.5 py-2.5 text-sm text-ink"
                />
                <input
                  type="text"
                  placeholder="End (e.g. Present)"
                  value={roleEnd}
                  onChange={(e) => setRoleEnd(e.target.value)}
                  className="rounded-[14px] border border-input-border bg-page px-3.5 py-2.5 text-sm text-ink"
                />
                <div className="sm:col-span-2 flex flex-wrap gap-2">
                  <input
                    type="text"
                    placeholder="Bullet 1"
                    value={roleBullet}
                    onChange={(e) => setRoleBullet(e.target.value)}
                    className="flex-1 rounded-[14px] border border-input-border bg-page px-3.5 py-2.5 text-sm text-ink"
                  />
                  {facts[0] && (
                    <Button
                      type="button"
                      size="sm"
                      variant="secondary"
                      onClick={() =>
                        setRoleBullet(`${facts[0].label}: ${facts[0].value ?? ''} ${facts[0].unit ?? ''}`.trim())
                      }
                    >
                      {m.linkVaultFact}
                    </Button>
                  )}
                </div>
                <div className="sm:col-span-2">
                  <Button type="submit" size="sm">
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    <span>{m.addRole}</span>
                  </Button>
                </div>
              </form>
            </Card>
          </div>
        )}

        {tab === 'education' && (
          <Card>
            <form onSubmit={handleSaveEducation} className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-muted">Degree</label>
                <input
                  type="text"
                  value={degree}
                  onChange={(e) => setDegree(e.target.value)}
                  className="mt-1 w-full rounded-[14px] border border-input-border bg-page px-4 py-2.5 text-sm text-ink"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-muted">School</label>
                <input
                  type="text"
                  value={school}
                  onChange={(e) => setSchool(e.target.value)}
                  className="mt-1 w-full rounded-[14px] border border-input-border bg-page px-4 py-2.5 text-sm text-ink"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-muted">Classification</label>
                <input
                  type="text"
                  value={classification}
                  onChange={(e) => setClassification(e.target.value)}
                  className="mt-1 w-full rounded-[14px] border border-input-border bg-page px-4 py-2.5 text-sm text-ink"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-muted">GPA</label>
                <input
                  type="text"
                  value={gpa}
                  onChange={(e) => setGpa(e.target.value)}
                  className="mt-1 w-full rounded-[14px] border border-input-border bg-page px-4 py-2.5 text-sm text-ink"
                />
              </div>
              <p className="sm:col-span-2 text-xs text-muted">{m.classificationNote}</p>
              <div className="sm:col-span-2">
                <Button type="submit" size="sm">
                  {m.save}
                </Button>
              </div>
            </form>
          </Card>
        )}

        {tab === 'skills' && (
          <Card className="space-y-4">
            <div className="space-y-3">
              {skillGroups.map((sg) => {
                const list = Array.isArray(sg.data.items) ? sg.data.items.map(String) : [];
                return (
                  <div key={sg.id}>
                    <p className="text-xs font-bold uppercase tracking-wider text-teal-text">
                      {String(sg.data.group ?? 'Skills')}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {list.map((s) => (
                        <Badge key={s} tone="mint">
                          {s}
                        </Badge>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
            <form onSubmit={handleAddSkill} className="flex flex-wrap gap-2 pt-2">
              <input
                type="text"
                placeholder="Add a skill (e.g. GraphQL)"
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                className="flex-1 rounded-[14px] border border-input-border bg-page px-4 py-2.5 text-sm text-ink"
              />
              <Button type="submit" size="sm">
                Add skill
              </Button>
            </form>
          </Card>
        )}

        {tab === 'projects' && (
          <div className="space-y-4">
            {projects.map((p) => (
              <Card key={p.id} className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-heading text-base font-bold text-ink">
                    {String(p.data.name ?? '')}
                  </h3>
                  <p className="text-xs font-semibold text-teal-text">
                    {String(p.data.stack ?? '')}
                  </p>
                  <p className="mt-1 text-sm text-muted">{String(p.data.result ?? '')}</p>
                </div>
                <button
                  type="button"
                  onClick={() => void deleteProfileItem(p.id)}
                  className="rounded-lg p-1.5 text-alert-accent hover:bg-alert-surface cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </Card>
            ))}

            <Card>
              <form onSubmit={handleAddProject} className="grid gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  placeholder="Project name"
                  value={projName}
                  onChange={(e) => setProjName(e.target.value)}
                  className="rounded-[14px] border border-input-border bg-page px-3.5 py-2.5 text-sm text-ink"
                />
                <input
                  type="text"
                  placeholder="Stack (e.g. React Native)"
                  value={projStack}
                  onChange={(e) => setProjStack(e.target.value)}
                  className="rounded-[14px] border border-input-border bg-page px-3.5 py-2.5 text-sm text-ink"
                />
                <input
                  type="text"
                  placeholder="Verified result"
                  value={projResult}
                  onChange={(e) => setProjResult(e.target.value)}
                  className="sm:col-span-2 rounded-[14px] border border-input-border bg-page px-3.5 py-2.5 text-sm text-ink"
                />
                <div className="sm:col-span-2">
                  <Button type="submit" size="sm">
                    {m.addProject}
                  </Button>
                </div>
              </form>
            </Card>
          </div>
        )}

        {tab === 'more' && (
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { title: 'Certifications', status: '2 added' },
              { title: 'Awards', status: 'None yet' },
              { title: 'Languages', status: 'English, French' },
              { title: 'Publications and grants', status: 'None yet' },
            ].map((sec) => (
              <Card key={sec.title}>
                <h3 className="font-heading text-base font-bold text-ink">{sec.title}</h3>
                <p className="mt-1 text-xs text-muted">{sec.status}</p>
              </Card>
            ))}
          </div>
        )}

        {/* Import CV Modal */}
        {importOpen && (
          <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          >
            <Card className="w-full max-w-md space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-heading text-lg font-bold text-ink">{m.importTitle}</h2>
                <button
                  type="button"
                  onClick={() => setImportOpen(false)}
                  className="text-muted hover:text-ink cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <p className="text-sm text-muted">{m.importBody}</p>
              <input
                type="file"
                accept=".pdf,.doc,.docx,image/*"
                className="block w-full text-xs text-muted file:mr-3 file:rounded-full file:border-0 file:bg-mint file:px-4 file:py-2 file:text-xs file:font-semibold file:text-teal-text"
              />
              <Button
                type="button"
                size="sm"
                className="w-full"
                onClick={async () => {
                  await addVaultFact({
                    label: 'Imported sprint velocity',
                    value: '6',
                    unit: 'weeks',
                    context: 'Imported CV',
                    verified: false,
                    imported: true,
                  });
                  setImportOpen(false);
                  notifySaved();
                }}
              >
                {m.importSave}
              </Button>
            </Card>
          </div>
        )}
      </PageTransition>
    </AppShell>
  );
}
