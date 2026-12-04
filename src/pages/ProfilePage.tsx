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
        <IconButton icon="settings" label="Account settings" to="#settings" />
      </Header>

      <PageMain>
        <section aria-label="Account overview">
          <article className="bg-surface-card border border-outline-variant rounded-xl p-gutter-lg flex items-center justify-between gap-gutter-md">
            <div className="flex items-center gap-gutter-md min-w-0">
              <img src={IMAGES.avatar} alt={USER.name} className="w-14 h-14 rounded-full object-cover border border-outline-variant shrink-0" />
              <div className="min-w-0 flex flex-col gap-0.5">
                <h2 className="font-headline text-title-md text-on-surface truncate">{USER.name}</h2>
                <p className="font-body text-body-sm text-on-surface-variant truncate">{USER.email}</p>
              </div>
            </div>
            <a href="#edit-profile" className="shrink-0 px-gutter-md py-gutter-xs rounded-full bg-surface-container text-on-surface font-label text-label-md hover:bg-outline-variant">
              Edit Profile
            </a>
          </article>
        </section>

        {MENU_GROUPS.map((group) => (
          <section key={group.title} aria-label={group.title} className="flex flex-col gap-gutter-sm">
            <h2 className="font-label text-label-md text-on-surface-variant px-gutter-xs">{group.title}</h2>
            <div className="bg-surface-card border border-outline-variant rounded-xl divide-y divide-outline-variant overflow-hidden">
              {group.items.map((item) => (
                <RowLink key={item.label} to={item.to}>
                  <div className="flex items-center gap-gutter-md">
                    <Icon name={item.icon} className="text-title-md text-on-surface-variant" />
                    <span className="font-title text-title-sm text-on-surface">{item.label}</span>
                  </div>
                  {item.badge ? (
                    <Badge tone="primary">{item.badge}</Badge>
                  ) : (
                    <Icon name="chevron_right" className="text-title-sm text-on-surface-variant" />
                  )}
                </RowLink>
              ))}
            </div>
          </section>
        ))}

        <section aria-label="Sign out">
          <button
            type="button"
            className="w-full py-gutter-md px-gutter-lg rounded-md bg-error-container border border-outline-variant text-on-error-container font-label text-label-lg hover:bg-surface-container transition-colors duration-state-change"
          >
            Log Out
          </button>
        </section>
      </PageMain>
    </>
  );
}
