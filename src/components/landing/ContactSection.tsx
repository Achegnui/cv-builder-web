'use client';

import React from 'react';
import { Mail, Phone } from 'lucide-react';
import { SectionReveal } from '@/components/motion/MotionPrimitives';
import { Card } from '@/components/ui/Card';

export function ContactSection() {
  return (
    <section id="contact" className="border-b border-card-border bg-page py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <SectionReveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-teal-text">
            Contact Support
          </p>
          <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Get in touch with us
          </h2>
          <p className="mt-3 text-base text-muted">
            Have questions about passes, regional formats, or evidence vaults? Reach out directly.
          </p>
        </SectionReveal>

        <SectionReveal delay={0.08} className="mt-10 grid gap-6 sm:grid-cols-2">
          <Card className="flex items-center gap-4 p-6">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-mint text-teal-text">
              <Mail className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted">Email Us</p>
              <a
                href="mailto:juventamukum@gmail.com"
                className="mt-1 font-heading text-lg font-bold text-ink hover:text-teal-text transition-colors"
              >
                juventamukum@gmail.com
              </a>
            </div>
          </Card>

          <Card className="flex items-center gap-4 p-6">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-mint text-teal-text">
              <Phone className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted">Call / WhatsApp</p>
              <a
                href="tel:+237680040174"
                className="mt-1 font-heading text-lg font-bold text-ink hover:text-teal-text transition-colors"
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