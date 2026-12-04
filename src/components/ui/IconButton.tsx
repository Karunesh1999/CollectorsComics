import { Link } from 'react-router-dom';
import Icon from './Icon';

interface IconButtonProps {
  icon: string;
  label: string;
  to?: string;
  onClick?: () => void;
  active?: boolean;
  dot?: boolean;
}

export default function IconButton({ icon, label, to, onClick, active = false, dot = false }: IconButtonProps) {
  const cls = `relative inline-flex items-center justify-center w-10 h-10 rounded-full border text-on-surface transition-colors duration-state-change ${
    active ? 'bg-secondary border-primary' : 'bg-surface-card border-outline-variant hover:bg-surface-container'
  }`;
  const content = (
    <>
      <Icon name={icon} filled={active} className="text-title-md" />
      {dot && <span aria-hidden="true" className="absolute top-2 right-2.5 w-2 h-2 rounded-full bg-primary" />}
    </>
  );
  return to ? (
    <Link to={to} aria-label={label} className={cls}>
      {content}
    </Link>
  ) : (
    <button type="button" aria-label={label} aria-pressed={active || undefined} onClick={onClick} className={cls}>
      {content}
    </button>
  );
}
