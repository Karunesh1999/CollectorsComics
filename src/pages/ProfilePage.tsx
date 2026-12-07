import { useState, type ReactNode } from 'react';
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
  const [profileName, setProfileName] = useState(USER.name);
  const [profileEmail, setProfileEmail] = useState(USER.email);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [draftName, setDraftName] = useState(USER.name);
  const [draftEmail, setDraftEmail] = useState(USER.email);
  const [isLogoutOpen, setIsLogoutOpen] = useState(false);
  const [isLoggedOut, setIsLoggedOut] = useState(false);

  if (isLoggedOut) {
    return (
      <>
        <Header>
          <h1 className="font-headline text-headline-md text-on-surface">Profile</h1>
        </Header>
        <PageMain className="pb-28">
          <section aria-label="Signed out" className="bg-surface-card border border-outline-variant rounded-2xl p-6 sm:p-8 text-center flex flex-col items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-surface-container flex items-center justify-center">
              <Icon name="logout" className="text-2xl text-on-surface-variant" />
            </div>
            <div className="flex flex-col gap-1">
              <h2 className="font-headline text-lg sm:text-xl text-on-surface">You are signed out</h2>
              <p className="font-body text-sm text-on-surface-variant">Sign back in to manage your profile, orders, and watchlist.</p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 mt-2">
              <button
                type="button"
                onClick={() => setIsLoggedOut(false)}
                className="px-5 py-2.5 rounded-full bg-primary text-on-primary font-label text-sm hover:bg-secondary transition-colors"
              >
                Sign In
              </button>
             
            </div>
          </section>
        </PageMain>
      </>
    );
  }

  return (
    <>
      <Header>
        <h1 className="font-headline text-headline-md text-on-surface">Profile</h1>
        <IconButton icon="settings" label="Account settings" to="/settings" />
      </Header>

      <PageMain className="pb-28">
        <section aria-label="Account overview" className="mb-6">
          <article className="bg-surface-card border border-outline-variant rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-3 sm:gap-4">
            <div className="flex items-center gap-3 sm:gap-4 min-w-0">
              <img src={IMAGES.avatar} alt={USER.name} className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover border-2 border-outline-variant shrink-0" />
              <div className="min-w-0 flex flex-col gap-0.5">
                <h2 className="font-headline text-lg sm:text-xl text-on-surface truncate">{profileName}</h2>
                <p className="font-body text-sm text-on-surface-variant truncate">{profileEmail}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setDraftName(profileName);
                setDraftEmail(profileEmail);
                setIsEditOpen(true);
              }}
              className="shrink-0 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-surface-container text-on-surface font-label text-sm hover:bg-outline-variant transition-colors"
            >
              Edit
            </button>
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
            onClick={() => setIsLogoutOpen(true)}
            className="w-full py-3 sm:py-4 px-4 sm:px-5 rounded-xl bg-error-container border border-outline-variant text-on-error-container font-label text-base hover:bg-error-container/80 transition-colors"
          >
            Log Out
          </button>
        </section>
      </PageMain>

      {isEditOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="edit-profile-title"
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 backdrop-blur-xs p-0 sm:p-4"
        >
          <div className="w-full max-w-md bg-surface-card border border-outline-variant rounded-t-2xl sm:rounded-2xl p-4 sm:p-5 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h2 id="edit-profile-title" className="font-headline text-lg text-on-surface">
                Edit Profile
              </h2>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setIsEditOpen(false)}
                className="p-1.5 rounded-full hover:bg-surface-container text-on-surface-variant hover:text-on-surface transition-colors"
              >
                <Icon name="close" className="text-xl" />
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (draftName.trim()) setProfileName(draftName.trim());
                if (draftEmail.trim()) setProfileEmail(draftEmail.trim());
                setIsEditOpen(false);
              }}
              className="flex flex-col gap-3"
            >
              <div>
                <label htmlFor="profile-name" className="block font-label text-xs text-on-surface-variant mb-1">
                  Display Name
                </label>
                <input
                  id="profile-name"
                  type="text"
                  required
                  value={draftName}
                  onChange={(e) => setDraftName(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-surface border border-outline-variant text-on-surface font-body text-sm focus:outline-none focus:border-on-surface"
                />
              </div>
              <div>
                <label htmlFor="profile-email" className="block font-label text-xs text-on-surface-variant mb-1">
                  Email Address
                </label>
                <input
                  id="profile-email"
                  type="email"
                  required
                  value={draftEmail}
                  onChange={(e) => setDraftEmail(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-surface border border-outline-variant text-on-surface font-body text-sm focus:outline-none focus:border-on-surface"
                />
              </div>
              <button
                type="submit"
                className="w-full mt-2 py-2.5 rounded-full bg-primary text-on-primary font-label text-sm hover:bg-secondary transition-colors"
              >
                Save Profile
              </button>
            </form>
          </div>
        </div>
      )}
      {isLogoutOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="logout-confirm-title"
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 backdrop-blur-xs p-0 sm:p-4"
        >
          <div className="w-full max-w-md bg-surface-card border border-outline-variant rounded-t-2xl sm:rounded-2xl p-4 sm:p-5 shadow-xl">
            <div className="flex items-center justify-between mb-3">
              <h2 id="logout-confirm-title" className="font-headline text-lg text-on-surface">Log Out</h2>
              <button
                type="button"
                onClick={() => setIsLogoutOpen(false)}
                className="p-1.5 rounded-full hover:bg-surface-container text-on-surface-variant transition-colors"
                aria-label="Close"
              >
                <Icon name="close" className="text-xl" />
              </button>
            </div>
            <p className="font-body text-sm text-on-surface-variant mb-5">
              Are you sure you want to log out of your account?
            </p>
            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setIsLogoutOpen(false)}
                className="px-4 py-2 rounded-full bg-surface-container text-on-surface font-label text-sm hover:bg-outline-variant transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsLogoutOpen(false);
                  setIsLoggedOut(true);
                }}
                className="px-4 py-2 rounded-full bg-error-container text-on-error-container font-label text-sm hover:bg-error-container/80 transition-colors"
              >
                Log Out
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
