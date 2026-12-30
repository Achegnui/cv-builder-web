import React from 'react';

type BadgeTone = 'mint' | 'amber' | 'alert' | 'neutral';

const toneClasses: Record<BadgeTone, string> = {
  mint: 'bg-mint text-teal-text',
  amber: 'bg-amber text-on-amber',
  alert: 'bg-alert-surface text-alert-text',
  neutral: 'border border-card-border bg-page text-muted',
};

export function Badge({
  children,
  tone = 'mint',
  className = '',
}: {
  children: React.ReactNode;
  tone?: BadgeTone;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold tracking-wide ${toneClasses[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
