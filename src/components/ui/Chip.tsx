import type { ReactNode } from 'react';

interface ChipProps {
  active?: boolean;
  onClick?: () => void;
  children: ReactNode;
}

export default function Chip({ active = false, onClick, children }: ChipProps) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`shrink-0 px-gutter-lg py-gutter-sm rounded-full border font-label text-label-md ${
        active
          ? 'bg-secondary text-on-secondary border-primary'
          : 'bg-surface-card text-on-surface border-outline-variant hover:bg-surface-container'
      }`}
    >
      {children}
    </button>
  );
}
