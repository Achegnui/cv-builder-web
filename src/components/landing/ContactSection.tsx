'use client';

import React from 'react';
import { EnvelopeSimple, Phone } from '@phosphor-icons/react';
import { SectionReveal } from '@/components/motion/MotionPrimitives';
import { Card } from '@/components/ui/Card';

export function ContactSection() {
  return (
    <section id="contact" className="border-b border-card-border bg-page py-20 sm:py-32">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <SectionReveal className="text-left">
          <p className="text-xs font-bold uppercase tracking-widest text-teal-text">
            Contact Support
          </p>
          <h2 className="mt-2 font-heading text-4xl sm:text-5xl font-extrabold tracking-tight text-ink">
            Get in touch with us
          </h2>
          <p className="mt-4 text-lg text-muted">
            Have questions about passes, regional formats, or evidence vaults? Reach out directly.
          </p>
        </SectionReveal>

        <SectionReveal delay={0.08} className="mt-12 grid gap-6 sm:grid-cols-2">
          <Card className="flex items-center gap-4 p-8">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-mint text-teal-text">
              <EnvelopeSimple className="h-7 w-7" weight="fill" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-muted">Email Us</p>
              <a
                href="mailto:juventamukum@gmail.com"
                className="mt-1.5 font-heading text-lg font-bold text-ink hover:text-teal-text transition-colors block"
              >
                juventamukum@gmail.com
              </a>
            </div>
          </Card>

          <Card className="flex items-center gap-4 p-8">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-mint text-teal-text">
              <Phone className="h-7 w-7" weight="fill" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-muted">Call / WhatsApp</p>
              <a
                href="tel:+237680040174"
                className="mt-1.5 font-heading text-lg font-bold text-ink hover:text-teal-text transition-colors block"
              >
                +237 680 040 174
              </a>
            </div>
          </Card>
        </SectionReveal>
      </div>
    </section>
  );
}