'use client';

import React, { useEffect, useState } from 'react';
import { AlertCircle, ArrowLeft, Printer } from 'lucide-react';
import { LanguageSwitch } from '@/components/i18n/LanguageSwitch';
import { useLanguage } from '@/i18n/LanguageProvider';

type JsonRecord = Record<string, unknown>;

type LoadState =
  | { status: 'loading' }
  | { status: 'unavailable' }
  | { status: 'error' }
  | { status: 'ready'; cv: unknown };

const COPY = {
  en: {
    loading: 'Loading CV...',
    unavailable: 'This CV is not available',
    unavailableDetail: 'The link may be invalid or the CV may no longer be shared.',
    error: 'Unable to load this CV',
    errorDetail: 'Please check your connection and try again.',
    print: 'Print',
    back: 'Back',
  },
  fr: {
    loading: 'Chargement du CV...',
    unavailable: 'Ce CV n’est pas disponible',
    unavailableDetail: 'Le lien est peut-être invalide ou le CV n’est plus partagé.',
    error: 'Impossible de charger ce CV',
    errorDetail: 'Veuillez vérifier votre connexion puis réessayer.',
    print: 'Imprimer',
    back: 'Retour',
  },
} as const;

function isRecord(value: unknown): value is JsonRecord {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function textValue(value: unknown): string {
  if (typeof value === 'string') return value;
  if (typeof value === 'number' || typeof value === 'boolean') return String(value);
  return '';
}

function findValue(record: JsonRecord, keys: string[]): unknown {
  for (const key of keys) {
    if (record[key] !== undefined && record[key] !== null && record[key] !== '') {
      return record[key];
    }
  }
  return undefined;
}

function unwrapCv(payload: unknown): unknown {
  if (!isRecord(payload)) return payload;
  for (const key of ['cv', 'CV', 'resume', 'document', 'data', 'share']) {
    if (payload[key] !== undefined && payload[key] !== null) {
      return payload[key];
    }
  }
  return payload;
}

function isEmptyPayload(payload: unknown): boolean {
  if (payload == null) return true;
  if (typeof payload === 'string') return payload.trim().length === 0;
  if (Array.isArray(payload)) return payload.length === 0;
  if (isRecord(payload)) {
    if (payload.available === false || payload.success === false) return true;
    return Object.keys(payload).length === 0;
  }
  return false;
}

function formatLabel(key: string): string {
  return key
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/[_-]+/g, ' ')
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function PrimitiveText({ value }: { value: unknown }) {
  const text = textValue(value);
  if (!text) return null;
  return <span className="whitespace-pre-wrap break-words">{text}</span>;
}

function ItemRecord({ item }: { item: JsonRecord }) {
  const title = findValue(item, [
    'title',
    'name',
    'position',
    'role',
    'degree',
    'institution',
    'school',
    'company',
    'organization',
  ]);
  const subtitle = findValue(item, [
    'company',
    'employer',
    'institution',
    'school',
    'organization',
    'issuer',
    'location',
  ]);
  const dates = findValue(item, ['dates', 'date', 'year', 'period', 'start', 'end']);
  const description = findValue(item, [
    'description',
    'summary',
    'content',
    'result',
    'details',
  ]);
  const bullets = findValue(item, ['bullets', 'responsibilities', 'achievements', 'items']);

  const used = new Set([
    'title',
    'name',
    'position',
    'role',
    'degree',
    'institution',
    'school',
    'company',
    'employer',
    'organization',
    'issuer',
    'location',
    'dates',
    'date',
    'year',
    'period',
    'start',
    'end',
    'description',
    'summary',
    'content',
    'result',
    'details',
    'bullets',
    'responsibilities',
    'achievements',
    'items',
  ]);

  const extraEntries = Object.entries(item).filter(
    ([key, value]) => !used.has(key) && value !== null && value !== ''
  );

  let dateText = '';
  if (typeof dates === 'string') {
    dateText = dates;
  } else if (isRecord(dates)) {
    dateText = [textValue(dates.start), textValue(dates.end)].filter(Boolean).join(' – ');
  } else if (Array.isArray(dates)) {
    dateText = dates.map(textValue).filter(Boolean).join(' – ');
  }
  if (!dateText && item.start && item.end) {
    dateText = `${textValue(item.start)} – ${textValue(item.end)}`;
  }

  return (
    <div className="break-inside-avoid">
      {(title !== undefined || subtitle !== undefined || dateText) && (
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <div>
            {title !== undefined && (
              <p className="font-semibold text-[#12201D]">
                <PrimitiveText value={title} />
              </p>
            )}
            {subtitle !== undefined && title !== subtitle && (
              <p className="text-sm text-[#4F605B]">
                <PrimitiveText value={subtitle} />
              </p>
            )}
          </div>
          {dateText && <p className="text-xs text-[#4F605B]">{dateText}</p>}
        </div>
      )}

      {description !== undefined && typeof description !== 'object' && (
        <p className="mt-1 leading-relaxed text-[#12201D]">
          <PrimitiveText value={description} />
        </p>
      )}

      {Array.isArray(bullets) && bullets.length > 0 && (
        <ul className="mt-1 list-disc space-y-1 pl-5 text-[#12201D]">
          {bullets.map((bullet, index) => (
            <li key={index} className="leading-relaxed">
              {typeof bullet === 'object' ? (
                <JsonValue value={bullet} compact />
              ) : (
                <PrimitiveText value={bullet} />
              )}
            </li>
          ))}
        </ul>
      )}

      {extraEntries.map(([key, value]) => (
        <div key={key} className="mt-1 text-sm text-[#4F605B]">
          <span className="font-semibold">{formatLabel(key)}: </span>
          {typeof value === 'object' ? <JsonValue value={value} compact /> : <PrimitiveText value={value} />}
        </div>
      ))}
    </div>
  );
}

function JsonValue({ value, compact = false }: { value: unknown; compact?: boolean }) {
  if (value == null) return null;
  if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') {
    return <PrimitiveText value={value} />;
  }

  if (Array.isArray(value)) {
    return (
      <ul className={compact ? 'space-y-1' : 'mt-2 space-y-3'}>
        {value.map((entry, index) =>
          isRecord(entry) ? (
            <li key={index}>
              <ItemRecord item={entry} />
            </li>
          ) : (
            <li key={index}>
              <PrimitiveText value={entry} />
            </li>
          )
        )}
      </ul>
    );
  }

  if (isRecord(value)) {
    return (
      <dl className={compact ? 'mt-1 space-y-1' : 'mt-2 space-y-2'}>
        {Object.entries(value).map(([key, entry]) =>
          entry === null || entry === '' ? null : (
            <div key={key} className="break-inside-avoid">
              <dt className="text-xs font-bold uppercase tracking-wide text-[#4F605B]">
                {formatLabel(key)}
              </dt>
              <dd className="mt-0.5 leading-relaxed text-[#12201D]">
                {typeof entry === 'object' ? <JsonValue value={entry} compact /> : <PrimitiveText value={entry} />}
              </dd>
            </div>
          )
        )}
      </dl>
    );
  }

  return null;
}

function CvDocument({ cv }: { cv: unknown }) {
  if (typeof cv === 'string') {
    return (
      <article className="min-h-[10rem] whitespace-pre-wrap break-words px-6 py-8 text-[15px] leading-relaxed text-[#12201D] sm:px-10 sm:py-10">
        {cv}
      </article>
    );
  }
  if (Array.isArray(cv)) {
    return (
      <article className="min-h-[10rem] px-6 py-8 sm:px-10 sm:py-10">
        <JsonValue value={cv} />
      </article>
    );
  }
  if (!isRecord(cv)) return null;

  const name = findValue(cv, [
    'display_name',
    'displayName',
    'fullName',
    'full_name',
    'name',
  ]);
  let displayName = textValue(name);
  if (!displayName && cv.firstName && cv.lastName) {
    displayName = `${textValue(cv.firstName)} ${textValue(cv.lastName)}`.trim();
  }
  const headline = findValue(cv, ['headline', 'title', 'jobTitle', 'job_title', 'role', 'profession']);
  const contacts = [
    findValue(cv, ['email']),
    findValue(cv, ['phone', 'phoneNumber', 'phone_number']),
    findValue(cv, ['location', 'address', 'city']),
    findValue(cv, ['website', 'portfolio', 'url']),
  ].map(textValue).filter(Boolean);

  const knownSectionKeys = new Set([
    'display_name',
    'displayName',
    'fullName',
    'full_name',
    'name',
    'firstName',
    'first_name',
    'lastName',
    'last_name',
    'headline',
    'title',
    'jobTitle',
    'job_title',
    'role',
    'profession',
    'email',
    'phone',
    'phoneNumber',
    'phone_number',
    'location',
    'address',
    'city',
    'website',
    'portfolio',
    'url',
  ]);

  const sectionAliases: Record<string, string> = {
    experience: 'Experience',
    experiences: 'Experience',
    workExperience: 'Experience',
    work_experience: 'Experience',
    education: 'Education',
    educations: 'Education',
    skills: 'Skills',
    skill: 'Skills',
    projects: 'Projects',
    certifications: 'Certifications',
    certificates: 'Certifications',
    languages: 'Languages',
    awards: 'Awards',
    publications: 'Publications',
    summary: 'Summary',
    profile: 'Profile',
  };

  const sectionEntries = Object.entries(cv).filter(
    ([key, value]) => !knownSectionKeys.has(key) && value !== null && value !== '' && sectionAliases[key]
  );
  const remainingEntries = Object.entries(cv).filter(
    ([key, value]) =>
      !knownSectionKeys.has(key) &&
      value !== null &&
      value !== '' &&
      !sectionAliases[key]
  );

  return (
    <article className="min-h-[10rem] px-6 py-8 text-[15px] sm:px-10 sm:py-10">
      {(displayName || headline || contacts.length > 0) && (
        <header className="border-b-2 border-[#0E6B5C] pb-5">
          {displayName && (
            <h1 className="break-words font-heading text-3xl font-bold tracking-tight text-[#0E6B5C] sm:text-4xl">
              {displayName}
            </h1>
          )}
          {headline !== undefined && (
            <p className="mt-1 font-medium text-[#12201D]">
              <PrimitiveText value={headline} />
            </p>
          )}
          {contacts.length > 0 && (
            <p className="mt-2 flex flex-wrap gap-x-2 text-sm text-[#4F605B]">
              {contacts.map((contact, index) => (
                <React.Fragment key={`${contact}-${index}`}>
                  {index > 0 && <span aria-hidden="true">·</span>}
                  <span className="break-words">{contact}</span>
                </React.Fragment>
              ))}
            </p>
          )}
        </header>
      )}

      <div className="mt-6 space-y-6">
        {sectionEntries.map(([key, value]) => (
          <section key={key} className="break-inside-avoid">
            <h2 className="font-heading text-sm font-bold uppercase tracking-[0.14em] text-[#0E6B5C]">
              {sectionAliases[key]}
            </h2>
            <div className="mt-2">
              {Array.isArray(value) ? (
                <div className="space-y-4">
                  {value.map((entry, index) =>
                    isRecord(entry) ? (
                      <ItemRecord key={index} item={entry} />
                    ) : (
                      <p key={index} className="leading-relaxed">
                        <PrimitiveText value={entry} />
                      </p>
                    )
                  )}
                </div>
              ) : typeof value === 'object' ? (
                <JsonValue value={value} />
              ) : (
                <p className="leading-relaxed text-[#12201D]">
                  <PrimitiveText value={value} />
                </p>
              )}
            </div>
          </section>
        ))}

        {remainingEntries.map(([key, value]) => (
          <section key={key} className="break-inside-avoid">
            <h2 className="font-heading text-sm font-bold uppercase tracking-[0.14em] text-[#0E6B5C]">
              {formatLabel(key)}
            </h2>
            <div className="mt-2">
              {typeof value === 'object' ? (
                <JsonValue value={value} />
              ) : (
                <p className="leading-relaxed text-[#12201D]">
                  <PrimitiveText value={value} />
                </p>
              )}
            </div>
          </section>
        ))}
      </div>
    </article>
  );
}

function readTokenFromHash(): string {
  const rawHash = window.location.hash.replace(/^#/, '').trim();
  if (!rawHash) return '';

  try {
    const decoded = decodeURIComponent(rawHash);
    const equalsIndex = decoded.indexOf('=');
    const tokenParam = decoded.startsWith('token=')
      ? decoded.slice('token='.length)
      : equalsIndex >= 0
        ? decoded.slice(equalsIndex + 1)
        : decoded;
    return tokenParam.trim();
  } catch {
    return rawHash;
  }
}

export function PublicCvPage() {
  const { language } = useLanguage();
  const copy = COPY[language];
  const [loadState, setLoadState] = useState<LoadState>({ status: 'loading' });
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const token = readTokenFromHash();
    const endpoint = process.env.NEXT_PUBLIC_SHARE_API;

    if (!token || !endpoint) {
      setLoadState({ status: endpoint ? 'unavailable' : 'error' });
      return;
    }
    const shareEndpoint = endpoint;

    const controller = new AbortController();
    async function load() {
      setLoadState({ status: 'loading' });
      try {
        const response = await fetch(shareEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({ token }),
          signal: controller.signal,
        });

        if (response.status === 404 || response.status === 410) {
          setLoadState({ status: 'unavailable' });
          return;
        }
        if (!response.ok) {
          setLoadState({ status: 'error' });
          return;
        }

        const contentType = response.headers.get('content-type') ?? '';
        let payload: unknown;
        if (contentType.includes('application/json')) {
          payload = await response.json();
        } else {
          const text = await response.text();
          try {
            payload = JSON.parse(text);
          } catch {
            payload = text;
          }
        }

        if (isRecord(payload)) {
          if (payload.available === false || payload.success === false) {
            setLoadState({ status: 'unavailable' });
            return;
          }
        }

        const cv = unwrapCv(payload);
        if (isEmptyPayload(cv)) {
          setLoadState({ status: 'unavailable' });
        } else {
          setLoadState({ status: 'ready', cv });
        }
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') return;
        setLoadState({ status: 'error' });
      }
    }

    void load();
    return () => controller.abort();
  }, [reloadKey]);

  useEffect(() => {
    const onHashChange = () => setReloadKey((value) => value + 1);
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const retry = () => setReloadKey((value) => value + 1);

  return (
    <main className="min-h-screen bg-[#F3F6F5] text-[#12201D] print:bg-white">
      <div className="mx-auto w-full max-w-5xl px-4 py-5 sm:px-6 sm:py-8 print:max-w-none print:px-0 print:py-0">
        <div className="mb-5 flex items-center justify-between print:hidden">
          <button
            type="button"
            onClick={() => {
              if (window.history.length > 1) window.history.back();
              else window.location.assign('/');
            }}
            className="inline-flex h-10 items-center gap-2 rounded-full border border-[#D3DED9] bg-white px-4 text-sm font-semibold text-[#4F605B] shadow-sm transition-colors hover:text-[#12201D]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {copy.back}
          </button>
          <div className="flex items-center gap-2">
            {loadState.status === 'ready' && (
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex h-10 items-center gap-2 rounded-full bg-[#0E6B5C] px-4 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#0A4F43]"
              >
                <Printer className="h-4 w-4" aria-hidden="true" />
                {copy.print}
              </button>
            )}
            <LanguageSwitch />
          </div>
        </div>

        {loadState.status === 'loading' && (
          <section className="flex min-h-[60vh] items-center justify-center" aria-live="polite">
            <div className="text-center">
              <div className="mx-auto h-9 w-9 animate-spin rounded-full border-2 border-[#D3DED9] border-t-[#0E6B5C]" />
              <p className="mt-4 text-sm font-semibold text-[#4F605B]">{copy.loading}</p>
            </div>
          </section>
        )}

        {loadState.status === 'unavailable' && (
          <section className="flex min-h-[60vh] items-center justify-center">
            <div className="max-w-md text-center">
              <h1 className="font-heading text-2xl font-bold text-[#12201D]">{copy.unavailable}</h1>
              <p className="mt-2 text-sm text-[#4F605B]">{copy.unavailableDetail}</p>
            </div>
          </section>
        )}

        {loadState.status === 'error' && (
          <section className="flex min-h-[60vh] items-center justify-center">
            <div className="max-w-md text-center">
              <AlertCircle className="mx-auto h-8 w-8 text-[#C2410C]" aria-hidden="true" />
              <h1 className="mt-3 font-heading text-2xl font-bold text-[#12201D]">{copy.error}</h1>
              <p className="mt-2 text-sm text-[#4F605B]">{copy.errorDetail}</p>
              <button
                type="button"
                onClick={retry}
                className="mt-5 rounded-full bg-[#0E6B5C] px-5 py-2.5 text-sm font-semibold text-white"
              >
                {language === 'fr' ? 'Réessayer' : 'Try again'}
              </button>
            </div>
          </section>
        )}

        {loadState.status === 'ready' && (
          <div className="mx-auto max-w-[800px] overflow-hidden rounded-lg border border-[#D3DED9] bg-white shadow-[0_12px_40px_rgba(18,32,29,0.08)] print:max-w-none print:rounded-none print:border-0 print:shadow-none">
            <CvDocument cv={loadState.cv} />
          </div>
        )}
      </div>

      <style jsx global>{`
        @media print {
          @page {
            size: A4;
            margin: 12mm;
          }
          body {
            background: white !important;
          }
        }
      `}</style>
    </main>
  );
}
