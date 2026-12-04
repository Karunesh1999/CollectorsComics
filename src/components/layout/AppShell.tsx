
import { Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import BottomNav from './BottomNav';

export default function AppShell() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant',
    });
  }, [pathname]);

  return (
    <div className="min-h-screen max-w-md mx-auto bg-surface flex flex-col">
      <Outlet />
      <BottomNav />
    </div>
  );
}
