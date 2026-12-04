import type { ReactNode } from 'react';

export default function PageMain({ children, gap = 'gap-section' }: { children: ReactNode; gap?: string }) {
  return <main className={`flex-1 px-page-margin pt-gutter-lg pb-24 flex flex-col ${gap}`}>{children}</main>;
}
