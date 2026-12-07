import { Link, useLocation } from 'react-router-dom';
import Icon from '../ui/Icon';

interface NavItem {
  to: string;
  label: string;
  icon: string;
  activeIcon: string;
  isActive: (path: string) => boolean;
}

const ITEMS: NavItem[] = [
  { to: '/', label: 'Home', icon: 'home', activeIcon: 'home', isActive: (p) => p === '/' },
  {
    to: '/marketplace',
    label: 'Marketplace',
    icon: 'storefront',
    activeIcon: 'storefront',
    isActive: (p) => p.startsWith('/marketplace') || p.startsWith('/comic'),
  },
  { to: '/auctions', label: 'Auctions', icon: 'gavel', activeIcon: 'gavel', isActive: (p) => p.startsWith('/auctions') },
  { to: '/profile', label: 'Profile', icon: 'person_outline', activeIcon: 'person', isActive: (p) => p.startsWith('/profile') },
];

export default function BottomNav() {
  const { pathname } = useLocation();

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 max-w-md mx-auto px-3 pb-3 pointer-events-none">
      <nav
        aria-label="Primary"
        className="pointer-events-auto bg-surface-card/90 backdrop-blur-md border border-outline-variant/70 rounded-2xl shadow-lg px-1.5 py-1.5"
      >
        <div className="grid grid-cols-4 items-center gap-1">
          {ITEMS.map((item) => {
            const active = item.isActive(pathname);
            return (
              <Link
                key={item.to}
                to={item.to}
                aria-current={active ? 'page' : undefined}
                className={`group flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-xl transition-all duration-200 ${
                  active
                    ? 'bg-primary text-on-primary shadow-sm'
                    : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-variant/40'
                }`}
              >
                <Icon
                  name={active ? item.activeIcon : item.icon}
                  filled={active}
                  className={`text-title-md transition-transform duration-200 ${
                    active ? 'scale-105' : 'group-hover:scale-105'
                  }`}
                />
                <span className={`font-label text-[11px] leading-tight ${active ? 'font-semibold' : 'font-medium'}`}>
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
