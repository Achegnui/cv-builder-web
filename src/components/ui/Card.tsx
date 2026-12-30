import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  as?: 'div' | 'section' | 'article';
}

export function Card({ children, className = '', as: Component = 'div' }: CardProps) {
  return (
    <Component
      className={`rounded-[20px] border border-card-border bg-card p-6 transition-colors ${className}`}
    >
      {children}
    </Component>
  );
}
