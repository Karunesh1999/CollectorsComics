import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/layout/Header';
import PageMain from '../components/layout/PageMain';
import Icon from '../components/ui/Icon';
import { USER } from '../data/profile';
import { IMAGES } from '../data/images';

export default function SettingsPage() {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState({
    orders: true,
    bids: true,
    priceDrops: true,
    auctions: true,
    marketing: false,
  });
  const [privacy, setPrivacy] = useState({
    showProfile: true,
    showActivity: true,
    allowMessages: true,
  });

  const toggleNotification = (key: keyof typeof notifications) => {
    setNotifications((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const togglePrivacy = (key: keyof typeof privacy) => {
    setPrivacy((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <>
      <Header>
        <div className="flex items-center gap-gutter-sm">
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Go back"
            className="p-2 rounded-full hover:bg-surface-card transition-colors"
          >
            <Icon name="arrow_back" className="text-on-surface" />
          </button>
          <h1 className="font-headline text-headline-md text-on-surface">Settings</h1>
        </div>
      </Header>

      <PageMain>
        {/* Profile Section */}
        <section aria-label="Profile settings" className="flex flex-col gap-gutter-sm mb-gutter-md">
          <h2 className="font-label text-label-md text-on-surface-variant px-gutter-xs">Profile</h2>
          <div className="bg-surface-card border border-outline-variant rounded-xl p-gutter-md flex items-center gap-gutter-md">
            <img
              src={IMAGES.avatar}
              alt={USER.name}
              className="w-16 h-16 rounded-full object-cover border border-outline-variant shrink-0"
            />
            <div className="flex-1 min-w-0">
              <h3 className="font-headline text-title-md text-on-surface truncate">{USER.name}</h3>
              <p className="font-body text-body-sm text-on-surface-variant truncate">{USER.email}</p>
            </div>
            <button
              type="button"
              className="px-gutter-md py-gutter-xs rounded-full bg-surface-container text-on-surface font-label text-label-md hover:bg-outline-variant"
            >
              Edit
            </button>
          </div>
        </section>

        {/* Account Section */}
        <section aria-label="Account settings" className="flex flex-col gap-gutter-sm mb-gutter-md">
          <h2 className="font-label text-label-md text-on-surface-variant px-gutter-xs">Account</h2>
          <div className="bg-surface-card border border-outline-variant rounded-xl divide-y divide-outline-variant overflow-hidden">
            <button type="button" className="w-full px-gutter-lg py-gutter-md flex items-center justify-between hover:bg-surface-container transition-colors">
              <div className="flex items-center gap-gutter-md">
                <Icon name="lock" className="text-on-surface-variant" />
                <span className="font-title text-title-sm text-on-surface">Change Password</span>
              </div>
              <Icon name="chevron_right" className="text-on-surface-variant" />
            </button>
            <button type="button" className="w-full px-gutter-lg py-gutter-md flex items-center justify-between hover:bg-surface-container transition-colors">
              <div className="flex items-center gap-gutter-md">
                <Icon name="email" className="text-on-surface-variant" />
                <span className="font-title text-title-sm text-on-surface">Email Preferences</span>
              </div>
              <Icon name="chevron_right" className="text-on-surface-variant" />
            </button>
            <button type="button" className="w-full px-gutter-lg py-gutter-md flex items-center justify-between hover:bg-surface-container transition-colors">
              <div className="flex items-center gap-gutter-md">
                <Icon name="credit_card" className="text-on-surface-variant" />
                <span className="font-title text-title-sm text-on-surface">Payment Methods</span>
              </div>
              <Icon name="chevron_right" className="text-on-surface-variant" />
            </button>
            <button type="button" className="w-full px-gutter-lg py-gutter-md flex items-center justify-between hover:bg-surface-container transition-colors">
              <div className="flex items-center gap-gutter-md">
                <Icon name="local_shipping" className="text-on-surface-variant" />
                <span className="font-title text-title-sm text-on-surface">Shipping Addresses</span>
              </div>
              <Icon name="chevron_right" className="text-on-surface-variant" />
            </button>
          </div>
        </section>

        {/* Notifications Section */}
        <section aria-label="Notification settings" className="flex flex-col gap-gutter-sm mb-gutter-md">
          <h2 className="font-label text-label-md text-on-surface-variant px-gutter-xs">Notifications</h2>
          <div className="bg-surface-card border border-outline-variant rounded-xl divide-y divide-outline-variant overflow-hidden">
            <div className="px-gutter-lg py-gutter-md flex items-center justify-between">
              <div className="flex items-center gap-gutter-md">
                <Icon name="inventory_2" className="text-on-surface-variant" />
                <span className="font-title text-title-sm text-on-surface">Order Updates</span>
              </div>
              <button
                type="button"
                onClick={() => toggleNotification('orders')}
                className={`w-12 h-7 rounded-full transition-colors relative ${
                  notifications.orders ? 'bg-primary' : 'bg-outline-variant'
                }`}
              >
                <span
                  className={`absolute top-1 w-5 h-5 rounded-full bg-white shadow transition-transform ${
                    notifications.orders ? 'left-6' : 'left-1'
                  }`}
                />
              </button>
            </div>
            <div className="px-gutter-lg py-gutter-md flex items-center justify-between">
              <div className="flex items-center gap-gutter-md">
                <Icon name="gavel" className="text-on-surface-variant" />
                <span className="font-title text-title-sm text-on-surface">Bid Activity</span>
              </div>
              <button
                type="button"
                onClick={() => toggleNotification('bids')}
                className={`w-12 h-7 rounded-full transition-colors relative ${
                  notifications.bids ? 'bg-primary' : 'bg-outline-variant'
                }`}
              >
                <span
                  className={`absolute top-1 w-5 h-5 rounded-full bg-white shadow transition-transform ${
                    notifications.bids ? 'left-6' : 'left-1'
                  }`}
                />
              </button>
            </div>
            <div className="px-gutter-lg py-gutter-md flex items-center justify-between">
              <div className="flex items-center gap-gutter-md">
                <Icon name="trending_down" className="text-on-surface-variant" />
                <span className="font-title text-title-sm text-on-surface">Price Drops</span>
              </div>
              <button
                type="button"
                onClick={() => toggleNotification('priceDrops')}
                className={`w-12 h-7 rounded-full transition-colors relative ${
                  notifications.priceDrops ? 'bg-primary' : 'bg-outline-variant'
                }`}
              >
                <span
                  className={`absolute top-1 w-5 h-5 rounded-full bg-white shadow transition-transform ${
                    notifications.priceDrops ? 'left-6' : 'left-1'
                  }`}
                />
              </button>
            </div>
            <div className="px-gutter-lg py-gutter-md flex items-center justify-between">
              <div className="flex items-center gap-gutter-md">
                <Icon name="trending_up" className="text-on-surface-variant" />
                <span className="font-title text-title-sm text-on-surface">Auction Alerts</span>
              </div>
              <button
                type="button"
                onClick={() => toggleNotification('auctions')}
                className={`w-12 h-7 rounded-full transition-colors relative ${
                  notifications.auctions ? 'bg-primary' : 'bg-outline-variant'
                }`}
              >
                <span
                  className={`absolute top-1 w-5 h-5 rounded-full bg-white shadow transition-transform ${
                    notifications.auctions ? 'left-6' : 'left-1'
                  }`}
                />
              </button>
            </div>
            <div className="px-gutter-lg py-gutter-md flex items-center justify-between">
              <div className="flex items-center gap-gutter-md">
                <Icon name="campaign" className="text-on-surface-variant" />
                <span className="font-title text-title-sm text-on-surface">Marketing & Promos</span>
              </div>
              <button
                type="button"
                onClick={() => toggleNotification('marketing')}
                className={`w-12 h-7 rounded-full transition-colors relative ${
                  notifications.marketing ? 'bg-primary' : 'bg-outline-variant'
                }`}
              >
                <span
                  className={`absolute top-1 w-5 h-5 rounded-full bg-white shadow transition-transform ${
                    notifications.marketing ? 'left-6' : 'left-1'
                  }`}
                />
              </button>
            </div>
          </div>
        </section>

        {/* Privacy Section */}
        <section aria-label="Privacy settings" className="flex flex-col gap-gutter-sm mb-gutter-md">
          <h2 className="font-label text-label-md text-on-surface-variant px-gutter-xs">Privacy</h2>
          <div className="bg-surface-card border border-outline-variant rounded-xl divide-y divide-outline-variant overflow-hidden">
            <div className="px-gutter-lg py-gutter-md flex items-center justify-between">
              <div className="flex items-center gap-gutter-md">
                <Icon name="public" className="text-on-surface-variant" />
                <span className="font-title text-title-sm text-on-surface">Public Profile</span>
              </div>
              <button
                type="button"
                onClick={() => togglePrivacy('showProfile')}
                className={`w-12 h-7 rounded-full transition-colors relative ${
                  privacy.showProfile ? 'bg-primary' : 'bg-outline-variant'
                }`}
              >
                <span
                  className={`absolute top-1 w-5 h-5 rounded-full bg-white shadow transition-transform ${
                    privacy.showProfile ? 'left-6' : 'left-1'
                  }`}
                />
              </button>
            </div>
            <div className="px-gutter-lg py-gutter-md flex items-center justify-between">
              <div className="flex items-center gap-gutter-md">
                <Icon name="history" className="text-on-surface-variant" />
                <span className="font-title text-title-sm text-on-surface">Show Activity</span>
              </div>
              <button
                type="button"
                onClick={() => togglePrivacy('showActivity')}
                className={`w-12 h-7 rounded-full transition-colors relative ${
                  privacy.showActivity ? 'bg-primary' : 'bg-outline-variant'
                }`}
              >
                <span
                  className={`absolute top-1 w-5 h-5 rounded-full bg-white shadow transition-transform ${
                    privacy.showActivity ? 'left-6' : 'left-1'
                  }`}
                />
              </button>
            </div>
            <div className="px-gutter-lg py-gutter-md flex items-center justify-between">
              <div className="flex items-center gap-gutter-md">
                <Icon name="chat" className="text-on-surface-variant" />
                <span className="font-title text-title-sm text-on-surface">Allow Messages</span>
              </div>
              <button
                type="button"
                onClick={() => togglePrivacy('allowMessages')}
                className={`w-12 h-7 rounded-full transition-colors relative ${
                  privacy.allowMessages ? 'bg-primary' : 'bg-outline-variant'
                }`}
              >
                <span
                  className={`absolute top-1 w-5 h-5 rounded-full bg-white shadow transition-transform ${
                    privacy.allowMessages ? 'left-6' : 'left-1'
                  }`}
                />
              </button>
            </div>
          </div>
        </section>

        {/* Danger Zone */}
        <section aria-label="Account actions" className="flex flex-col gap-gutter-sm mb-gutter-md">
          <h2 className="font-label text-label-md text-on-surface-variant px-gutter-xs">Account Actions</h2>
          <div className="bg-surface-card border border-outline-variant rounded-xl divide-y divide-outline-variant overflow-hidden">
            <button type="button" className="w-full px-gutter-lg py-gutter-md flex items-center justify-between hover:bg-surface-container text-error transition-colors">
              <div className="flex items-center gap-gutter-md">
                <Icon name="download" className="text-error" />
                <span className="font-title text-title-sm">Download My Data</span>
              </div>
              <Icon name="chevron_right" className="text-on-surface-variant" />
            </button>
            <button type="button" className="w-full px-gutter-lg py-gutter-md flex items-center justify-between hover:bg-surface-container text-error transition-colors">
              <div className="flex items-center gap-gutter-md">
                <Icon name="delete_forever" className="text-error" />
                <span className="font-title text-title-sm">Delete Account</span>
              </div>
              <Icon name="chevron_right" className="text-on-surface-variant" />
            </button>
          </div>
        </section>

        {/* App Info */}
        <section aria-label="App info" className="text-center pb-8">
          <p className="font-body text-body-xs text-on-surface-variant">Collectors Comics v1.0.0</p>
          <p className="font-body text-body-xs text-on-surface-variant">Made with ♥ for collectors</p>
        </section>
      </PageMain>
    </>
  );
}