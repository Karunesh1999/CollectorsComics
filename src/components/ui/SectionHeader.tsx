import { Link } from 'react-router-dom';

interface SectionHeaderProps {
  title: string;
  linkLabel?: string;
  to?: string;
}

export default function SectionHeader({ title, linkLabel, to }: SectionHeaderProps) {
  return (
    <div className="flex items-center justify-between">
      <h2 className="font-headline text-title-md text-on-surface">{title}</h2>
      {linkLabel && to && (
        <Link to={to} className="font-label text-label-md text-on-surface-variant hover:text-on-surface">
          {linkLabel}
        </Link>
      )}
    </div>
  );
}
