'use client';

import React from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'motion/react';
import { useLanguage } from '@/i18n/LanguageProvider';

const screens = [
  { src: '/images/app/dashboard.png', en: 'See your CV health', fr: 'Voyez la santé de votre CV', offset: '' },
  { src: '/images/app/my-cvs.png', en: 'All your CVs in one place', fr: 'Tous vos CV au même endroit', offset: 'lg:mt-16' },
  { src: '/images/app/cv-detail.png', en: 'Change format, content and style', fr: 'Changez le format, le contenu et le style', offset: '' },
  { src: '/images/app/preview.png', en: 'Preview before you export', fr: 'Aperçu avant l’export', offset: '' },
  { src: '/images/app/cover-letter.png', en: 'Write cover letters', fr: 'Rédigez vos lettres de motivation', offset: 'lg:mt-16' },
  { src: '/images/app/job-tracker.png', en: 'Follow every application', fr: 'Suivez chaque candidature', offset: '' },
];

export function AppScreensSection() {
  const { language } = useLanguage();
  const fr = String(language).startsWith('fr');
  const still = useReducedMotion();

  return (
    <section className="bg-mint py-20 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="max-w-2xl font-heading text-4xl font-bold tracking-tight text-ink sm:text-5xl">
          {fr ? 'Dans l’application' : 'Inside the app'}
        </h2>
        <p className="mt-3 text-muted">{fr ? 'Écrans illustrés avec des données fictives.' : 'Screens illustrated with sample data.'}</p>
        <div className="mt-14 grid gap-14 sm:grid-cols-3 sm:gap-6 lg:gap-12">
          {screens.map((s, i) => (
            <motion.figure
              key={s.src}
              className={`mx-auto w-full max-w-[300px] ${s.offset}`}
              initial={still ? false : { opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ type: 'spring', bounce: 0.2, duration: 0.9, delay: (i % 3) * 0.12 }}
            >
              <div className="overflow-hidden rounded-[44px] border-[10px] border-[#12201D] bg-[#F7F9F8] shadow-2xl">
                <Image src={s.src} alt={fr ? s.fr : s.en} width={576} height={1246} sizes="300px" className="h-auto w-full" />
              </div>
              <figcaption className="mt-5 text-center font-semibold text-ink">{fr ? s.fr : s.en}</figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
