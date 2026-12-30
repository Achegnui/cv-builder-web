'use client';

import React from 'react';
import { UserCheck } from 'lucide-react';
import type { CvRow, ProfileItemRow, ProfileRow } from '@/data/types';
import { useLanguage } from '@/i18n/LanguageProvider';
import { appMessages } from '@/i18n/appMessages';

interface CvLivePreviewProps {
  cv: CvRow;
  profile: ProfileRow | null;
  items: ProfileItemRow[];
  hasActivePass: boolean;
}

const FONT_CSS: Record<string, string> = {
  inter: 'var(--font-inter), sans-serif',
  arimo: 'Arial, Helvetica, sans-serif',
  gelasio: 'Georgia, serif',
  lora: 'Georgia, serif',
  merriweather: 'Georgia, serif',
  'source-sans-3': 'var(--font-inter), sans-serif',
  'playfair-display': 'Georgia, serif',
};

export function CvLivePreview({ cv, profile, items, hasActivePass }: CvLivePreviewProps) {
  const { language } = useLanguage();
  const watermarkText = appMessages[language].editor.watermarkText;

  const style = cv.style ?? {
    paperSize: 'Letter',
    accentColor: '#0E6B5C',
    spacing: 'comfortable',
    blackOnly: false,
  };
  const accent = style.blackOnly ? '#111111' : style.accentColor;
  const template = cv.template_id ?? 'classic';
  const region = cv.region_id ?? 'us';
  const defaults = (profile?.defaults ?? {}) as Record<string, string | undefined>;

  const experiences = items.filter(
    (i) => i.section === 'experience' && cv.content.experienceIds.includes(i.id)
  );
  const educations = items.filter(
    (i) => i.section === 'education' && cv.content.educationIds.includes(i.id)
  );
  const skills = items.filter(
    (i) => i.section === 'skills' && cv.content.skillIds.includes(i.id)
  );
  const projects = items.filter(
    (i) => i.section === 'projects' && cv.content.projectIds.includes(i.id)
  );

  const showPhoto =
    cv.content.includePhoto && (region === 'german' || region === 'europass');

  const padClass = style.spacing === 'compact' ? 'p-5 text-[12px]' : 'p-7 text-[13px]';

  return (
    <div
      className={`relative overflow-hidden rounded-[20px] border border-card-border bg-white text-[#12201D] shadow-sm ${padClass}`}
      style={{ fontFamily: FONT_CSS[cv.font_id ?? 'inter'] }}
    >
      {/* Free Watermark */}
      {!hasActivePass && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.07]"
        >
          <span className="-rotate-25 text-center font-heading text-3xl font-bold tracking-widest text-[#12201D] select-none">
            {watermarkText}
          </span>
        </div>
      )}

      {/* Header */}
      <div
        className={`flex items-start justify-between gap-4 border-b-2 pb-4 ${
          template === 'modern' ? 'rounded-xl bg-[#F7F9F8] p-4 border-b-0' : ''
        }`}
        style={{ borderColor: accent }}
      >
        <div>
          <h2
            className={`font-heading font-bold tracking-tight ${
              template === 'academic' ? 'text-xl uppercase' : 'text-2xl'
            }`}
            style={{ color: accent }}
          >
            {profile?.display_name ?? 'Alex Morgan'}
          </h2>
          <p className="mt-1 text-xs text-[#4F605B]">
            {[defaults.email, defaults.phone, defaults.location, defaults.website]
              .filter(Boolean)
              .join(' · ')}
          </p>
          {cv.content.includeDob && (region === 'german' || region === 'europass') && (
            <p className="mt-0.5 text-[11px] text-[#4F605B]">DOB: 14 May 1999</p>
          )}
        </div>

        {showPhoto && (
          <div className="flex h-16 w-14 shrink-0 items-center justify-center rounded-lg border border-[#D3DED9] bg-[#E8F1EE] text-[#0E6B5C]">
            <UserCheck className="h-6 w-6" aria-hidden="true" />
          </div>
        )}
      </div>

      <div className={style.spacing === 'compact' ? 'mt-3 space-y-3' : 'mt-5 space-y-4'}>
        {/* Summary */}
        {cv.content.summaryIncluded && profile?.summary && (
          <section>
            <h3
              className="font-heading text-xs font-bold uppercase tracking-wider"
              style={{ color: accent }}
            >
              {region === 'uk' ? 'Personal Profile' : 'Summary'}
            </h3>
            <p className="mt-1 leading-relaxed text-[#12201D]">{profile.summary}</p>
          </section>
        )}

        {/* Experience */}
        {experiences.length > 0 && (
          <section>
            <h3
              className="font-heading text-xs font-bold uppercase tracking-wider"
              style={{ color: accent }}
            >
              Experience
            </h3>
            <div className="mt-2 space-y-2.5">
              {experiences.map((exp) => {
                const title = String(exp.data.title ?? '');
                const company = String(exp.data.company ?? '');
                const start = String(exp.data.start ?? '');
                const end = String(exp.data.end ?? '');
                const bullets = Array.isArray(exp.data.bullets) ? exp.data.bullets : [];
                return (
                  <div key={exp.id}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-bold text-[#12201D]">
                        {title} · <span className="font-medium text-[#4F605B]">{company}</span>
                      </p>
                      <span className="text-[11px] text-[#4F605B]">
                        {start} – {end}
                      </span>
                    </div>
                    <ul className="mt-1 list-disc pl-4 space-y-0.5 text-[#12201D]">
                      {bullets.map((b, i) => (
                        <li key={i}>{String(b)}</li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Education */}
        {educations.length > 0 && (
          <section>
            <h3
              className="font-heading text-xs font-bold uppercase tracking-wider"
              style={{ color: accent }}
            >
              Education
            </h3>
            <div className="mt-1.5 space-y-1.5">
              {educations.map((edu) => (
                <div key={edu.id} className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <p className="font-bold text-[#12201D]">
                      {String(edu.data.degree ?? '')} — {String(edu.data.school ?? '')}
                    </p>
                    <p className="text-[11px] text-[#4F605B]">
                      {edu.data.classification ? `Classification: ${String(edu.data.classification)}` : ''}
                      {edu.data.classification && edu.data.gpa ? ' · ' : ''}
                      {edu.data.gpa ? `GPA: ${String(edu.data.gpa)}` : ''}
                    </p>
                  </div>
                  <span className="text-[11px] text-[#4F605B]">{String(edu.data.year ?? '')}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Projects */}
        {projects.length > 0 && (
          <section>
            <h3
              className="font-heading text-xs font-bold uppercase tracking-wider"
              style={{ color: accent }}
            >
              Projects
            </h3>
            <div className="mt-1.5 space-y-1.5">
              {projects.map((proj) => (
                <div key={proj.id}>
                  <p className="font-bold text-[#12201D]">
                    {String(proj.data.name ?? '')}{' '}
                    <span className="font-normal text-[#4F605B]">
                      ({String(proj.data.stack ?? '')})
                    </span>
                  </p>
                  <p className="text-[#12201D]">{String(proj.data.result ?? '')}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Skills */}
        {skills.length > 0 && (
          <section>
            <h3
              className="font-heading text-xs font-bold uppercase tracking-wider"
              style={{ color: accent }}
            >
              Skills
            </h3>
            <div className="mt-1.5 space-y-1">
              {skills.map((sk) => {
                const list = Array.isArray(sk.data.items) ? sk.data.items.join(', ') : '';
                return (
                  <p key={sk.id}>
                    <span className="font-semibold">{String(sk.data.group ?? '')}: </span>
                    <span>{list}</span>
                  </p>
                );
              })}
            </div>
          </section>
        )}
      </div>

      {/* Paper footer indicator */}
      <div className="mt-5 flex items-center justify-between border-t border-[#D3DED9] pt-2 text-[10px] text-[#4F605B]">
        <span>{region.toUpperCase()} Format · {template}</span>
        <span>{style.paperSize}</span>
      </div>
    </div>
  );
}
