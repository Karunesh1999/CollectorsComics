import type { ReactNode } from 'react';

export default function Header({ children }: { children: ReactNode }) {
  return (
    <header className="sticky top-0 z-30 bg-surface border-b border-outline-variant px-page-margin py-gutter-md flex items-center justify-between gap-gutter-md">
      {children}
    </header>
  );
}
