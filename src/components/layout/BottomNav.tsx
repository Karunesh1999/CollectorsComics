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
  { to: '/watchlist', label: 'Watchlist', icon: 'bookmark_border', activeIcon: 'bookmark', isActive: (p) => p.startsWith('/watchlist') },
  { to: '/profile', label: 'Profile', icon: 'person_outline', activeIcon: 'person', isActive: (p) => p.startsWith('/profile') },
];

export default function BottomNav() {
  const { pathname } = useLocation();

  return (
    <nav
      aria-label="Primary"
      className="fixed bottom-0 left-0 right-0 z-40 bg-surface-card border-t border-outline-variant max-w-md mx-auto"
    >
      <div className="grid grid-cols-5 h-16 items-center">
        {ITEMS.map((item) => {
          const active = item.isActive(pathname);
          return (
            <Link
              key={item.to}
              to={item.to}
              aria-current={active ? 'page' : undefined}
              className={`flex flex-col items-center justify-center gap-0.5 ${
                active ? 'text-on-surface' : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              {active ? (
                <span className="inline-flex items-center justify-center px-gutter-md py-0.5 rounded-full bg-secondary text-on-secondary">
                  <Icon name={item.activeIcon} filled className="text-title-md" />
                </span>
              ) : (
                <Icon name={item.icon} className="text-title-md" />
              )}
              <span className="font-label text-label-sm">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
