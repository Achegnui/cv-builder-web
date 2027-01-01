'use client';

import React from 'react';
import Image from 'next/image';
import { DownloadSimple } from '@phosphor-icons/react';
import { useLanguage } from '@/i18n/LanguageProvider';
import { SectionReveal } from '@/components/motion/MotionPrimitives';

export function AndroidSection() {
  const { t } = useLanguage();

  return (
    <section id="android-app" className="border-b border-card-border bg-page py-20 sm:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
        <SectionReveal className="lg:col-span-6">
          <div className="overflow-hidden rounded-[24px] border border-card-border bg-mint/30 p-2 shadow-sm">
            <Image
              src="/images/new/phone 1.jpg"
              alt={t.android.imageAlt}
              width={1200}
              height={675}
              className="h-auto w-full rounded-[20px] object-cover"
            />
          </div>
        </SectionReveal>

        <SectionReveal delay={0.08} className="lg:col-span-6 text-left">
          <p className="text-xs font-bold uppercase tracking-widest text-teal-text">
            {t.android.eyebrow}
          </p>
          <h2 className="mt-2 font-heading text-4xl sm:text-5xl font-extrabold tracking-tight text-ink">
            {t.android.title}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted font-medium">{t.android.subtitle}</p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <div className="inline-flex items-center gap-2.5 rounded-[18px] border border-card-border bg-card px-6 py-4 text-sm font-bold text-ink shadow-sm">
              <DownloadSimple className="h-5 w-5 text-teal-text" weight="fill" aria-hidden="true" />
              <span>{t.android.downloadApk}</span>
            </div>
          </div>

          <p className="mt-4 text-xs font-semibold text-muted">{t.android.syncNote}</p>
        </SectionReveal>
      </div>
    </section>
  );
}
