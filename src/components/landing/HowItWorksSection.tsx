'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import Image from 'next/image';
import { useLanguage } from '@/i18n/LanguageProvider';
import { SectionReveal } from '@/components/motion/MotionPrimitives';

export function HowItWorksSection() {
  const { t } = useLanguage();
  const [active, setActive] = useState(0);

  return (
    <section className="bg-page py-20 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionReveal className="max-w-3xl">
          <h2 className="font-heading text-4xl font-bold tracking-tight text-ink sm:text-5xl">{t.howItWorks.title}</h2>
          <p className="mt-4 text-lg text-muted">{t.howItWorks.subtitle}</p>
        </SectionReveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-2">
          <div className="relative min-h-[420px] overflow-hidden rounded-[28px] lg:sticky lg:top-24 lg:h-[70vh]">
            <Image src="/images/site/graduate-2.jpg" alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover object-top" />
          </div>
          <ol>
            {t.howItWorks.steps.map((item, i) => (
              <motion.li key={item.step} onViewportEnter={() => setActive(i)} viewport={{ margin: '-45% 0px -45% 0px' }} className="relative flex min-h-[14rem] items-center p-6 sm:p-8">
                {active === i && <motion.span layoutId="step-highlight" className="absolute inset-0 rounded-[28px] bg-mint" transition={{ type: 'spring', bounce: 0.18, duration: 0.6 }} />}
                <div className="relative flex gap-6">
                  <span className="font-heading text-3xl font-bold text-teal-text">{item.step}</span>
                  <div>
                    <h3 className="font-heading text-2xl font-bold text-ink">{item.title}</h3>
                    <p className="mt-2 leading-relaxed text-muted">{item.description}</p>
                  </div>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
