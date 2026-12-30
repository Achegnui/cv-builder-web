'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowRight, Download } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageProvider';
import { SectionReveal } from '@/components/motion/MotionPrimitives';
import { Button, ButtonLink } from '@/components/ui/Button';

export function AndroidSection() {
  const { t } = useLanguage();

  return (
    <section id="android-app" className="bg-page py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
        <SectionReveal className="lg:col-span-6">
          <div className="overflow-hidden rounded-[20px] border border-card-border bg-mint/40">
            <Image
              src="/images/android-app-showcase.jpg"
              alt={t.android.imageAlt}
              width={1200}
              height={675}
              className="h-auto w-full object-cover"
            />
          </div>
        </SectionReveal>

        <SectionReveal delay={0.08} className="lg:col-span-6">
          <p className="text-xs font-bold uppercase tracking-widest text-teal-text">
            {t.android.eyebrow}
          </p>
          <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {t.android.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">{t.android.subtitle}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button
              type="button"
              variant="amber"
              size="lg"
              onClick={() => {
                // Placeholder Android APK download notice in frontend-only mode
                alert('Android APK build is linked in your release pipeline.');
              }}
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>{t.android.downloadApk}</span>
            </Button>

            <ButtonLink href="/app" variant="primary" size="lg">
              <span>{t.android.useWebInstead}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>

          <p className="mt-4 text-xs font-medium text-muted">{t.android.syncNote}</p>
        </SectionReveal>
      </div>
    </section>
  );
}
