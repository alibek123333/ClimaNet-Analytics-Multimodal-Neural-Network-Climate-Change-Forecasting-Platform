import React from 'react';
import { StatusBadge, BadgeTone } from './StatusBadge';

interface MetricCardProps {
  label: string;
  value: string;
  sublabel?: string;
  delta?: string;
  deltaTone?: BadgeTone;
  icon?: React.ReactNode;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  label,
  value,
  sublabel,
  delta,
  deltaTone = 'info',
  icon,
}) => (
  <article className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <span style={{ fontSize: 12.5, fontWeight: 500, color: 'var(--text-secondary)' }}>
        {label}
      </span>
      {icon && (
        <span
          style={{
            width: 32,
            height: 32,
            borderRadius: 8,
            background: 'var(--accent-primary-soft)',
            color: 'var(--accent-primary)',
            display: 'grid',
            placeItems: 'center',
          }}
        >
          {icon}
        </span>
      )}
    </div>
    <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, flexWrap: 'wrap' }}>
      <span className="mono" style={{ fontSize: 26, fontWeight: 700, letterSpacing: '-0.03em' }}>
        {value}
      </span>
      {delta && <StatusBadge label={delta} tone={deltaTone} />}
    </div>
    {sublabel && (
      <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{sublabel}</span>
    )}
  </article>
);
