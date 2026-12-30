'use client';

import React from 'react';
import { motion } from 'motion/react';
import type { AdminChartPoint } from '@/data/repositories';
import { Card } from '@/components/ui/Card';

interface AdminChartsProps {
  data: AdminChartPoint[];
  revenueLabel: string;
  exportsLabel: string;
}

export function AdminCharts({ data, revenueLabel, exportsLabel }: AdminChartsProps) {
  if (data.length === 0) return null;

  const width = 460;
  const height = 160;
  const padX = 16;
  const padY = 16;

  const maxRev = Math.max(...data.map((d) => d.revenueXaf), 1);
  const maxExports = Math.max(...data.map((d) => d.exportsCount), 1);

  const linePoints = data
    .map((d, i) => {
      const x = padX + (i / Math.max(1, data.length - 1)) * (width - padX * 2);
      const y = height - padY - (d.revenueXaf / maxRev) * (height - padY * 2);
      return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Revenue Draw-In Line Chart */}
      <Card>
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-base font-bold text-ink">{revenueLabel}</h2>
          <span className="text-xs font-medium text-muted">XAF</span>
        </div>
        <div className="mt-4">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="h-44 w-full overflow-visible"
            role="img"
            aria-label={revenueLabel}
          >
            <line
              x1={padX}
              y1={height - padY}
              x2={width - padX}
              y2={height - padY}
              stroke="currentColor"
              className="text-card-border"
              strokeWidth="1"
            />
            <motion.path
              key={linePoints}
              d={linePoints}
              fill="none"
              stroke="#0E6B5C"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0, opacity: 0.2 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            />
          </svg>
          <div className="mt-2 flex justify-between text-[11px] text-muted">
            <span>{data[0]?.date}</span>
            <span>{data[data.length - 1]?.date}</span>
          </div>
        </div>
      </Card>

      {/* Exports Bar Chart */}
      <Card>
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-base font-bold text-ink">{exportsLabel}</h2>
          <span className="text-xs font-medium text-muted">PDF</span>
        </div>
        <div className="mt-4 flex h-44 items-end gap-2 border-b border-card-border pb-2 pt-4">
          {data.map((d, idx) => {
            const pct = Math.max(12, Math.round((d.exportsCount / maxExports) * 100));
            return (
              <div key={d.date} className="flex flex-1 flex-col items-center gap-1 h-full justify-end">
                <motion.div
                  initial={{ scaleY: 0, opacity: 0 }}
                  animate={{ scaleY: 1, opacity: 1 }}
                  transition={{ duration: 0.45, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
                  style={{ height: `${pct}%`, transformOrigin: 'bottom' }}
                  className="w-full max-w-[28px] rounded-t-lg bg-primary"
                  title={`${d.date}: ${d.exportsCount}`}
                />
              </div>
            );
          })}
        </div>
        <div className="mt-2 flex justify-between text-[11px] text-muted">
          <span>{data[0]?.date}</span>
          <span>{data[data.length - 1]?.date}</span>
        </div>
      </Card>
    </div>
  );
}
