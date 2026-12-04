import type { ReactNode } from 'react';

type Tone = 'primary' | 'neutral' | 'warning' | 'success' | 'error';

const TONES: Record<Tone, string> = {
  primary: 'bg-secondary text-on-secondary',
  neutral: 'bg-surface-container text-on-surface',
  warning: 'bg-warning-container text-on-warning-container',
  success: 'bg-success-container text-on-success-container',
  error: 'bg-error-container text-on-error-container',
};

interface BadgeProps {
  tone?: Tone;
  children: ReactNode;
  className?: string;
}

export default function Badge({ tone = 'neutral', children, className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-gutter-sm py-0.5 rounded-full font-label text-label-sm tabular-nums ${TONES[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
