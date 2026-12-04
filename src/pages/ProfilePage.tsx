import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/layout/Header';
import PageMain from '../components/layout/PageMain';
import IconButton from '../components/ui/IconButton';
import Icon from '../components/ui/Icon';
import Badge from '../components/ui/Badge';
import { MENU_GROUPS, USER } from '../data/profile';
import { IMAGES } from '../data/images';

const rowCls =
  'px-gutter-lg py-gutter-md flex items-center justify-between hover:bg-surface-container transition-colors duration-state-change';

function RowLink({ to, children }: { to: string; children: ReactNode }) {
  // Hash-only targets are placeholders for screens that don't exist yet.
  return to.startsWith('/') ? (
    <Link to={to} className={rowCls}>{children}</Link>
  ) : (
    <a href={to} className={rowCls}>{children}</a>
  );
}

export default function ProfilePage() {
  return (
    <>
      <Header>
        <h1 className="font-headline text-headline-md text-on-surface">Profile</h1>
        <IconButton icon="settings" label="Account settings" to="/settings" />
      </Header>

      <PageMain className="pb-8">
        <section aria-label="Account overview" className="mb-6">
          <article className="bg-surface-card border border-outline-variant rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-3 sm:gap-4">
            <div className="flex items-center gap-3 sm:gap-4 min-w-0">
              <img src={IMAGES.avatar} alt={USER.name} className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover border-2 border-outline-variant shrink-0" />
              <div className="min-w-0 flex flex-col gap-0.5">
                <h2 className="font-headline text-lg sm:text-xl text-on-surface truncate">{USER.name}</h2>
                <p className="font-body text-sm text-on-surface-variant truncate">{USER.email}</p>
              </div>
            </div>
            <a href="#edit-profile" className="shrink-0 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-surface-container text-on-surface font-label text-sm hover:bg-outline-variant transition-colors">
              Edit
            </a>
          </article>
        </section>

        {MENU_GROUPS.map((group) => (
          <section key={group.title} aria-label={group.title} className="mb-5 sm:mb-6">
            <h2 className="font-label text-sm text-on-surface-variant px-1 sm:px-2 mb-2">{group.title}</h2>
            <div className="bg-surface-card border border-outline-variant rounded-2xl divide-y divide-outline-variant overflow-hidden">
              {group.items.map((item) => (
                <RowLink key={item.label} to={item.to}>
                  <div className="flex items-center gap-3 sm:gap-4">
                    <Icon name={item.icon} className="text-xl text-on-surface-variant" />
                    <span className="font-title text-base text-on-surface">{item.label}</span>
                  </div>
                  {item.badge ? (
                    <Badge tone="primary">{item.badge}</Badge>
                  ) : (
                    <Icon name="chevron_right" className="text-xl text-on-surface-variant" />
                  )}
                </RowLink>
              ))}
            </div>
          </section>
        ))}

        <section aria-label="Sign out" className="mt-6">
          <button
            type="button"
            className="w-full py-3 sm:py-4 px-4 sm:px-5 rounded-xl bg-error-container border border-outline-variant text-on-error-container font-label text-base hover:bg-error-container/80 transition-colors"
          >
            Log Out
          </button>
        </section>
      </PageMain>
    </>
  );
}
