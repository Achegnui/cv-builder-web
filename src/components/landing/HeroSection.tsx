'use client';

import React from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from '@phosphor-icons/react';
import { useLanguage } from '@/i18n/LanguageProvider';
import { ButtonLink } from '@/components/ui/Button';

export function HeroSection() {
  const { t } = useLanguage();
  const still = useReducedMotion();

  return (
    <section className="relative bg-page lg:grid lg:min-h-[640px] lg:grid-cols-2">
      <motion.div
        className="relative h-[420px] sm:h-[520px] lg:order-2 lg:h-auto"
        initial={still ? false : { clipPath: 'inset(0 0 100% 0)' }}
        animate={{ clipPath: 'inset(0 0 0% 0)' }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <Image src="/images/site/graduate-1.jpg" alt="" fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover object-[center_30%]" />
      </motion.div>

      <div className="flex items-center px-6 py-14 sm:px-10 lg:justify-end lg:py-24 lg:pr-16">
        <div className="max-w-xl">
          <h1 className="font-heading text-5xl font-bold leading-[1.02] tracking-tight text-ink sm:text-6xl xl:text-7xl">
            {t.hero.title.split(' ').map((word, i) => (
              <React.Fragment key={`${word}-${i}`}>
                <motion.span className="inline-block" initial={still ? false : { opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 + i * 0.07, type: 'spring', bounce: 0.2 }}>{word}</motion.span>{' '}
              </React.Fragment>
            ))}
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-muted">{t.hero.subtitle}</p>
          <div className="mt-9 flex flex-wrap items-center gap-6">
            <ButtonLink href="#android-app" size="lg" variant="primary" className="group">
              <span>{t.hero.secondaryCta}</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transform-none" weight="bold" aria-hidden="true" />
            </ButtonLink>
            <a href="#pricing" className="text-sm font-semibold text-ink underline underline-offset-4">{t.nav.pricing}</a>
          </div>
          <p className="mt-8 pt-5 text-sm text-muted">{t.hero.trustNote}</p>
        </div>
      </div>
    </section>
  );
}
