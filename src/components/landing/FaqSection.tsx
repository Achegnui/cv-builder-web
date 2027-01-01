'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CaretDown } from '@phosphor-icons/react';
import { useLanguage } from '@/i18n/LanguageProvider';
import { SectionReveal } from '@/components/motion/MotionPrimitives';

export function FaqSection() {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="border-b border-card-border bg-card py-20 sm:py-32">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <SectionReveal className="text-left">
          <p className="text-xs font-bold uppercase tracking-widest text-teal-text">
            {t.faq.eyebrow}
          </p>
          <h2 className="mt-2 font-heading text-4xl sm:text-5xl font-extrabold tracking-tight text-ink">
            {t.faq.title}
          </h2>
        </SectionReveal>

        <div className="mt-12 space-y-4">
          {t.faq.items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.q}
                className="rounded-[24px] border border-card-border bg-page overflow-hidden shadow-xs"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-8 py-6 text-left font-heading text-lg font-bold text-ink hover:bg-mint/30 transition-colors cursor-pointer"
                >
                  <span>{item.q}</span>
                  <CaretDown
                    className={`h-5 w-5 shrink-0 text-teal-text transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    weight="bold"
                    aria-hidden="true"
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="border-t border-card-border px-8 py-5 text-sm leading-relaxed text-muted font-medium">
                        {item.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
