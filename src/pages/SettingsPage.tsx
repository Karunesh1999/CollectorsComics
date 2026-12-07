import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/layout/Header';
import PageMain from '../components/layout/PageMain';
import Icon from '../components/ui/Icon';
import { USER } from '../data/profile';
import { IMAGES } from '../data/images';

type SettingsModal = 'profile' | 'password' | 'email' | 'payment' | 'shipping' | 'download' | 'delete' | null;

export default function SettingsPage() {
  const navigate = useNavigate();
  const [activeModal, setActiveModal] = useState<SettingsModal>(null);
  const [profileName, setProfileName] = useState(USER.name);
  const [profileEmail, setProfileEmail] = useState(USER.email);
  const [draftName, setDraftName] = useState(USER.name);
  const [draftEmail, setDraftEmail] = useState(USER.email);
  const [passwordSaved, setPasswordSaved] = useState(false);
  const [emailPrefs, setEmailPrefs] = useState({
    digest: true,
    priceDrops: true,
    sellerUpdates: false,
  });
  const [paymentCards, setPaymentCards] = useState([
    { id: 'card-1', brand: 'Visa', last4: '4242', expiry: '08/28', isDefault: true },
  ]);
  const [newCardLast4, setNewCardLast4] = useState('');
  const [addresses, setAddresses] = useState([
    { id: 'addr-1', label: 'Home', line: '742 Evergreen Terrace, Austin, TX 78701', isDefault: true },
  ]);
  const [newAddress, setNewAddress] = useState('');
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

  const handleDownloadData = () => {
    const payload = {
      profile: { name: profileName, email: profileEmail },
      notifications,
      emailPreferences: emailPrefs,
      privacy,
      paymentMethods: paymentCards,
      shippingAddresses: addresses,
      exportedAt: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'collectors-comics-data.json';
    link.click();
    URL.revokeObjectURL(url);
    setActiveModal('download');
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
              <h3 className="font-headline text-title-md text-on-surface truncate">{profileName}</h3>
              <p className="font-body text-body-sm text-on-surface-variant truncate">{profileEmail}</p>
            </div>
            <button
              type="button"
              onClick={() => {
                setDraftName(profileName);
                setDraftEmail(profileEmail);
                setActiveModal('profile');
              }}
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
            <button
              type="button"
              onClick={() => {
                setPasswordSaved(false);
                setActiveModal('password');
              }}
              className="w-full px-gutter-lg py-gutter-md flex items-center justify-between hover:bg-surface-container transition-colors"
            >
              <div className="flex items-center gap-gutter-md">
                <Icon name="lock" className="text-on-surface-variant" />
                <span className="font-title text-title-sm text-on-surface">Change Password</span>
              </div>
              <Icon name="chevron_right" className="text-on-surface-variant" />
            </button>
            <button
              type="button"
              onClick={() => setActiveModal('email')}
              className="w-full px-gutter-lg py-gutter-md flex items-center justify-between hover:bg-surface-container transition-colors"
            >
              <div className="flex items-center gap-gutter-md">
                <Icon name="email" className="text-on-surface-variant" />
                <span className="font-title text-title-sm text-on-surface">Email Preferences</span>
              </div>
              <Icon name="chevron_right" className="text-on-surface-variant" />
            </button>
            <button
              type="button"
              onClick={() => setActiveModal('payment')}
              className="w-full px-gutter-lg py-gutter-md flex items-center justify-between hover:bg-surface-container transition-colors"
            >
              <div className="flex items-center gap-gutter-md">
                <Icon name="credit_card" className="text-on-surface-variant" />
                <span className="font-title text-title-sm text-on-surface">Payment Methods</span>
              </div>
              <Icon name="chevron_right" className="text-on-surface-variant" />
            </button>
            <button
              type="button"
              onClick={() => setActiveModal('shipping')}
              className="w-full px-gutter-lg py-gutter-md flex items-center justify-between hover:bg-surface-container transition-colors"
            >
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
            <button
              type="button"
              onClick={handleDownloadData}
              className="w-full px-gutter-lg py-gutter-md flex items-center justify-between hover:bg-surface-container text-error transition-colors"
            >
              <div className="flex items-center gap-gutter-md">
                <Icon name="download" className="text-error" />
                <span className="font-title text-title-sm">Download My Data</span>
              </div>
              <Icon name="chevron_right" className="text-on-surface-variant" />
            </button>
            <button
              type="button"
              onClick={() => setActiveModal('delete')}
              className="w-full px-gutter-lg py-gutter-md flex items-center justify-between hover:bg-surface-container text-error transition-colors"
            >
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

      {activeModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="settings-modal-title"
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 backdrop-blur-xs p-0 sm:p-4"
        >
          <div className="no-scrollbar w-full max-w-md bg-surface-card border border-outline-variant rounded-t-2xl sm:rounded-2xl p-4 sm:p-5 shadow-xl max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h2 id="settings-modal-title" className="font-headline text-lg text-on-surface">
                {activeModal === 'profile'
                  ? 'Edit Profile'
                  : activeModal === 'password'
                  ? 'Change Password'
                  : activeModal === 'email'
                  ? 'Email Preferences'
                  : activeModal === 'payment'
                  ? 'Payment Methods'
                  : activeModal === 'shipping'
                  ? 'Shipping Addresses'
                  : activeModal === 'download'
                  ? 'Data Exported'
                  : 'Delete Account'}
              </h2>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setActiveModal(null)}
                className="p-1.5 rounded-full hover:bg-surface-container text-on-surface-variant hover:text-on-surface transition-colors"
              >
                <Icon name="close" className="text-xl" />
              </button>
            </div>

            {activeModal === 'profile' && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (draftName.trim()) setProfileName(draftName.trim());
                  if (draftEmail.trim()) setProfileEmail(draftEmail.trim());
                  setActiveModal(null);
                }}
                className="flex flex-col gap-3"
              >
                <div>
                  <label htmlFor="edit-name" className="block font-label text-xs text-on-surface-variant mb-1">
                    Display Name
                  </label>
                  <input
                    id="edit-name"
                    type="text"
                    required
                    value={draftName}
                    onChange={(e) => setDraftName(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-surface border border-outline-variant text-on-surface font-body text-sm focus:outline-none focus:border-on-surface"
                  />
                </div>
                <div>
                  <label htmlFor="edit-email" className="block font-label text-xs text-on-surface-variant mb-1">
                    Email Address
                  </label>
                  <input
                    id="edit-email"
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
            )}

            {activeModal === 'password' && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setPasswordSaved(true);
                }}
                className="flex flex-col gap-3"
              >
                <input
                  type="password"
                  required
                  placeholder="Current password"
                  className="w-full px-3 py-2 rounded-lg bg-surface border border-outline-variant text-on-surface font-body text-sm focus:outline-none focus:border-on-surface"
                />
                <input
                  type="password"
                  required
                  minLength={6}
                  placeholder="New password (min 6 chars)"
                  className="w-full px-3 py-2 rounded-lg bg-surface border border-outline-variant text-on-surface font-body text-sm focus:outline-none focus:border-on-surface"
                />
                <input
                  type="password"
                  required
                  minLength={6}
                  placeholder="Confirm new password"
                  className="w-full px-3 py-2 rounded-lg bg-surface border border-outline-variant text-on-surface font-body text-sm focus:outline-none focus:border-on-surface"
                />
                {passwordSaved && (
                  <p className="font-label text-xs text-success">Password updated successfully.</p>
                )}
                <button
                  type="submit"
                  className="w-full mt-1 py-2.5 rounded-full bg-primary text-on-primary font-label text-sm hover:bg-secondary transition-colors"
                >
                  Update Password
                </button>
              </form>
            )}

            {activeModal === 'email' && (
              <div className="flex flex-col gap-3">
                {[
                  { key: 'digest' as const, label: 'Weekly Auction Digest' },
                  { key: 'priceDrops' as const, label: 'Watchlist Price Drops' },
                  { key: 'sellerUpdates' as const, label: 'Seller & Consignment Tips' },
                ].map((item) => (
                  <div key={item.key} className="flex items-center justify-between py-2 border-b border-outline-variant last:border-b-0">
                    <span className="font-body text-sm text-on-surface">{item.label}</span>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={emailPrefs[item.key]}
                      onClick={() => setEmailPrefs((prev) => ({ ...prev, [item.key]: !prev[item.key] }))}
                      className={`w-12 h-7 rounded-full transition-colors relative ${
                        emailPrefs[item.key] ? 'bg-primary' : 'bg-outline-variant'
                      }`}
                    >
                      <span
                        className={`absolute top-1 w-5 h-5 rounded-full bg-white transition-transform ${
                          emailPrefs[item.key] ? 'left-6' : 'left-1'
                        }`}
                      />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {activeModal === 'payment' && (
              <div className="flex flex-col gap-3">
                <div className="divide-y divide-outline-variant border border-outline-variant rounded-xl bg-surface">
                  {paymentCards.map((card) => (
                    <div key={card.id} className="px-3 py-2.5 flex items-center justify-between">
                      <div>
                        <div className="font-body text-sm text-on-surface">
                          {card.brand} •••• {card.last4}
                        </div>
                        <div className="font-body text-[11px] text-on-surface-variant">Expires {card.expiry}</div>
                      </div>
                      {card.isDefault && (
                        <span className="px-2 py-0.5 rounded-full bg-primary-container text-on-primary-container font-label text-[11px]">
                          Default
                        </span>
                      )}
                    </div>
                  ))}
                </div>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const digits = newCardLast4.replace(/\D/g, '').slice(-4);
                    if (digits.length !== 4) return;
                    setPaymentCards((prev) => [
                      ...prev,
                      { id: `card-${Date.now()}`, brand: 'Mastercard', last4: digits, expiry: '12/29', isDefault: false },
                    ]);
                    setNewCardLast4('');
                  }}
                  className="flex gap-2"
                >
                  <input
                    type="text"
                    maxLength={4}
                    value={newCardLast4}
                    onChange={(e) => setNewCardLast4(e.target.value)}
                    placeholder="Last 4 digits"
                    className="flex-1 px-3 py-2 rounded-lg bg-surface border border-outline-variant text-on-surface font-body text-sm focus:outline-none focus:border-on-surface"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-full bg-primary text-on-primary font-label text-xs hover:bg-secondary transition-colors"
                  >
                    Add Card
                  </button>
                </form>
              </div>
            )}

            {activeModal === 'shipping' && (
              <div className="flex flex-col gap-3">
                <div className="divide-y divide-outline-variant border border-outline-variant rounded-xl bg-surface">
                  {addresses.map((addr) => (
                    <div key={addr.id} className="px-3 py-2.5 flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <div className="font-label text-xs text-on-surface">{addr.label}</div>
                        <div className="font-body text-sm text-on-surface-variant truncate">{addr.line}</div>
                      </div>
                      {addr.isDefault && (
                        <span className="px-2 py-0.5 rounded-full bg-primary-container text-on-primary-container font-label text-[11px] shrink-0">
                          Default
                        </span>
                      )}
                    </div>
                  ))}
                </div>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!newAddress.trim()) return;
                    setAddresses((prev) => [
                      ...prev,
                      { id: `addr-${Date.now()}`, label: 'Additional', line: newAddress.trim(), isDefault: false },
                    ]);
                    setNewAddress('');
                  }}
                  className="flex gap-2"
                >
                  <input
                    type="text"
                    value={newAddress}
                    onChange={(e) => setNewAddress(e.target.value)}
                    placeholder="Street, City, State ZIP"
                    className="flex-1 px-3 py-2 rounded-lg bg-surface border border-outline-variant text-on-surface font-body text-sm focus:outline-none focus:border-on-surface"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-full bg-primary text-on-primary font-label text-xs hover:bg-secondary transition-colors"
                  >
                    Add
                  </button>
                </form>
              </div>
            )}
            {activeModal === 'download' && (
              <div className="flex flex-col gap-3">
                <p className="font-body text-sm text-on-surface-variant">
                  Your account data has been downloaded as <strong className="text-on-surface">collectors-comics-data.json</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="w-full py-2.5 rounded-full bg-primary text-on-primary font-label text-sm hover:bg-secondary transition-colors"
                >
                  Done
                </button>
              </div>
            )}

            {activeModal === 'delete' && (
              <div className="flex flex-col gap-4">
                <p className="font-body text-sm text-on-surface-variant">
                  Are you sure you want to permanently delete your account? This action cannot be undone and will remove your listings, bids, and saved data.
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveModal(null)}
                    className="flex-1 py-2.5 rounded-full border border-outline-variant bg-surface text-on-surface font-label text-sm hover:bg-surface-container transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveModal(null);
                      navigate('/');
                    }}
                    className="flex-1 py-2.5 rounded-full bg-error text-white font-label text-sm hover:opacity-90 transition-opacity"
                  >
                    Delete Account
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}