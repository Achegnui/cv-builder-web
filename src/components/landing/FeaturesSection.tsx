'use client';

import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import Image from 'next/image';
import { useLanguage } from '@/i18n/LanguageProvider';
import { SectionReveal } from '@/components/motion/MotionPrimitives';

export function FeaturesSection() {
  const { t } = useLanguage();
  const still = useReducedMotion();
  const photo = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: photo, offset: ['start end', 'center center'] });
  const clipPath = useTransform(scrollYProgress, [0, 1], ['inset(8% 12% 8% 12% round 32px)', 'inset(0% 0% 0% 0% round 0px)']);
  const scale = useTransform(scrollYProgress, [0, 1], [1.2, 1]);

  return (
    <section id="features" className="bg-card">
      <motion.div ref={photo} style={still ? undefined : { clipPath }} className="relative h-[280px] overflow-hidden sm:h-[460px]">
        <motion.div style={still ? undefined : { scale }} className="absolute inset-0">
          <Image src="/images/site/cv-desk.jpg" alt="" fill sizes="100vw" className="object-cover" />
        </motion.div>
      </motion.div>
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
        <SectionReveal className="max-w-3xl">
          <h2 className="font-heading text-4xl font-bold tracking-tight text-ink sm:text-5xl">{t.features.title}</h2>
          <p className="mt-4 text-lg text-muted">{t.features.subtitle}</p>
        </SectionReveal>
        <div className="mt-14 grid gap-x-16 gap-y-12 md:grid-cols-2">
          {t.features.items.map((item) => (
            <SectionReveal key={item.id}>
              <div className="">
                <h3 className="font-heading text-2xl font-bold text-ink">{item.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{item.description}</p>
                <p className="mt-3 text-sm font-semibold text-teal-text">{item.detail}</p>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
