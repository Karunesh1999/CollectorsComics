import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/layout/Header';
import PageMain from '../components/layout/PageMain';
import Icon from '../components/ui/Icon';
import Badge from '../components/ui/Badge';
import { USER } from '../data/profile';
import { IMAGES, getImage } from '../data/images';
import { formatPrice } from '../utils/format';

const SHOP_LISTINGS = [
  { id: '1', title: 'Amazing Spider-Man', issue: '#300', publisher: 'Marvel', grade: 'CGC 9.8', price: 1450, image: getImage('marketplace', 49), views: 342, saves: 28 },
  { id: '2', title: 'Uncanny X-Men', issue: '#12', publisher: 'Marvel', grade: 'CGC 8.0', price: 780, image: getImage('weekly_auctions', 66), views: 215, saves: 15 },
  { id: '3', title: 'Batman: Year One', issue: '#404', publisher: 'DC Comics', grade: 'CGC 9.4', price: 295, image: getImage('marketplace', 1), views: 189, saves: 12 },
  { id: '4', title: 'Harbor Mystery', issue: '#12', publisher: 'Quality', grade: 'CBCS 7.5', price: 620, image: getImage('weekly_auctions', 21), views: 156, saves: 9 },
];

export default function ShopPage() {
  const navigate = useNavigate();
  const [activeSheet, setActiveSheet] = useState<'analytics' | 'earnings' | null>(null);

  const stats = [
    { label: 'Total Sales', value: '47', icon: 'shopping_cart' },
    { label: 'Active Listings', value: '6', icon: 'collections_bookmark' },
    { label: 'Rating', value: '4.9', icon: 'star' },
  ];

  return (
    <>
      <Header>
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Go back"
            className="p-2 rounded-full hover:bg-surface-card transition-colors"
          >
            <Icon name="arrow_back" className="text-on-surface" />
          </button>
          <h1 className="font-headline text-xl sm:text-2xl text-on-surface">My Shop</h1>
        </div>
      </Header>

      <PageMain className="pb-8">
        {/* Shop Header */}
        <section aria-label="Shop overview" className="mb-5 sm:mb-6">
          <article className="bg-surface-card border border-outline-variant rounded-2xl p-4 sm:p-5 flex items-center gap-3 sm:gap-4">
            <img
              src={IMAGES.avatar}
              alt={USER.name}
              className="w-16 sm:w-20 h-16 sm:h-20 rounded-full object-cover border-2 border-primary shrink-0"
            />
            <div className="flex-1 min-w-0">
              <h2 className="font-headline text-lg sm:text-xl text-on-surface truncate">{USER.name}'s Comics</h2>
              <p className="font-body text-sm text-on-surface-variant truncate">{USER.email}</p>
              <div className="flex items-center gap-1.5 sm:gap-2 mt-1">
                <Icon name="verified" className="text-primary text-sm" />
                <span className="font-label text-sm text-primary">Verified Seller</span>
              </div>
            </div>
          </article>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-2 sm:gap-3 mt-3 sm:mt-4">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-surface-card border border-outline-variant rounded-xl px-2 py-3 sm:p-4 flex flex-col items-center justify-center gap-1 sm:gap-1.5">
                <Icon name={stat.icon} className="text-on-surface-variant text-xl" />
                <span className="font-headline text-xl sm:text-2xl text-on-surface tabular-nums">{stat.value}</span>
                <span className="font-label text-[11px] sm:text-xs text-on-surface-variant text-center leading-tight whitespace-nowrap">{stat.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Quick Actions */}
        <section aria-label="Shop actions" className="mb-5 sm:mb-6">
          <h2 className="font-label text-sm sm:text-base text-on-surface-variant px-1 sm:px-2 mb-2">Manage Shop</h2>
          <div className="bg-surface-card border border-outline-variant rounded-2xl divide-y divide-outline-variant overflow-hidden">
            <button
              type="button"
              onClick={() => navigate('/listings')}
              className="w-full px-4 sm:px-5 py-3 sm:py-4 flex items-center justify-between hover:bg-surface-container transition-colors"
            >
              <div className="flex items-center gap-3 sm:gap-4">
                <Icon name="add_circle" className="text-on-surface-variant text-xl" />
                <span className="font-title text-base text-on-surface">Add New Listing</span>
              </div>
              <Icon name="chevron_right" className="text-on-surface-variant text-xl" />
            </button>
            <button
              type="button"
              onClick={() => setActiveSheet('analytics')}
              className="w-full px-4 sm:px-5 py-3 sm:py-4 flex items-center justify-between hover:bg-surface-container transition-colors"
            >
              <div className="flex items-center gap-3 sm:gap-4">
                <Icon name="analytics" className="text-on-surface-variant text-xl" />
                <span className="font-title text-base text-on-surface">Analytics</span>
              </div>
              <Icon name="chevron_right" className="text-on-surface-variant text-xl" />
            </button>
            <button
              type="button"
              onClick={() => setActiveSheet('earnings')}
              className="w-full px-4 sm:px-5 py-3 sm:py-4 flex items-center justify-between hover:bg-surface-container transition-colors"
            >
              <div className="flex items-center gap-3 sm:gap-4">
                <Icon name="payments" className="text-on-surface-variant text-xl" />
                <span className="font-title text-base text-on-surface">Earnings</span>
              </div>
              <Icon name="chevron_right" className="text-on-surface-variant text-xl" />
            </button>
          </div>
        </section>

        {/* Active Listings */}
        <section aria-label="Active listings">
          <div className="flex items-center justify-between mb-3 sm:mb-4">
            <h2 className="font-headline text-lg sm:text-xl text-on-surface">Active Listings</h2>
            <button
              type="button"
              onClick={() => navigate('/listings')}
              className="font-label text-sm sm:text-base text-primary hover:underline"
            >
              View All
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 sm:gap-3">
            {SHOP_LISTINGS.slice(0, 4).map((item) => (
              <article key={item.id} className="bg-surface-card border border-outline-variant rounded-xl overflow-hidden flex flex-col">
                <div className="relative aspect-[2/3]">
                  <img src={item.image} alt={`${item.title} ${item.issue}`} className="w-full h-full object-cover" />
                  <Badge tone="primary" className="absolute top-2 left-2 text-xs">{item.grade}</Badge>
                </div>
                <div className="p-2 sm:p-3 flex flex-col gap-0.5">
                  <span className="font-body text-xs text-on-surface-variant truncate">{item.publisher}</span>
                  <span className="font-title text-xs sm:text-sm text-on-surface truncate">{item.title} {item.issue}</span>
                  <span className="font-label text-sm sm:text-base text-on-surface tabular-nums">{formatPrice(item.price)}</span>
                  <div className="flex items-center gap-2 text-on-surface-variant pt-1">
                    <span className="font-body text-xs flex items-center gap-1">
                      <Icon name="visibility" className="text-xs" /> {item.views}
                    </span>
                    <span className="font-body text-xs flex items-center gap-1">
                      <Icon name="bookmark_border" className="text-xs" /> {item.saves}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </PageMain>

      {activeSheet && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="shop-sheet-title"
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 backdrop-blur-xs p-0 sm:p-4"
        >
          <div className="no-scrollbar w-full max-w-md bg-surface-card border border-outline-variant rounded-t-2xl sm:rounded-2xl p-4 sm:p-5 shadow-xl max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h2 id="shop-sheet-title" className="font-headline text-lg text-on-surface">
                {activeSheet === 'analytics' ? 'Shop Analytics' : 'Shop Earnings'}
              </h2>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setActiveSheet(null)}
                className="p-1.5 rounded-full hover:bg-surface-container text-on-surface-variant hover:text-on-surface transition-colors"
              >
                <Icon name="close" className="text-xl" />
              </button>
            </div>

            {activeSheet === 'analytics' ? (
              <div className="flex flex-col gap-4">
                <div className="grid grid-cols-2 gap-2.5">
                  <div className="bg-surface border border-outline-variant rounded-xl p-3">
                    <span className="font-body text-xs text-on-surface-variant">Total Views</span>
                    <div className="font-headline text-xl text-on-surface mt-0.5 tabular-nums">1,842</div>
                    <span className="font-label text-[11px] text-success">+18% this week</span>
                  </div>
                  <div className="bg-surface border border-outline-variant rounded-xl p-3">
                    <span className="font-body text-xs text-on-surface-variant">Total Saves</span>
                    <div className="font-headline text-xl text-on-surface mt-0.5 tabular-nums">142</div>
                    <span className="font-label text-[11px] text-success">+12% this week</span>
                  </div>
                  <div className="bg-surface border border-outline-variant rounded-xl p-3">
                    <span className="font-body text-xs text-on-surface-variant">Conversion Rate</span>
                    <div className="font-headline text-xl text-on-surface mt-0.5 tabular-nums">2.6%</div>
                    <span className="font-body text-[11px] text-on-surface-variant">Last 30 days</span>
                  </div>
                  <div className="bg-surface border border-outline-variant rounded-xl p-3">
                    <span className="font-body text-xs text-on-surface-variant">Avg. Sale Price</span>
                    <div className="font-headline text-xl text-on-surface mt-0.5 tabular-nums">$385</div>
                    <span className="font-body text-[11px] text-on-surface-variant">47 total sales</span>
                  </div>
                </div>

                <div>
                  <h3 className="font-label text-xs text-on-surface-variant mb-2">Top Performing Listings</h3>
                  <div className="bg-surface border border-outline-variant rounded-xl divide-y divide-outline-variant">
                    {[
                      { title: 'Amazing Spider-Man #300', views: 342, saves: 28 },
                      { title: 'Uncanny X-Men #12', views: 215, saves: 15 },
                      { title: 'Batman: Year One #404', views: 189, saves: 12 },
                    ].map((item) => (
                      <div key={item.title} className="px-3 py-2.5 flex items-center justify-between gap-2">
                        <span className="font-body text-sm text-on-surface truncate">{item.title}</span>
                        <span className="font-label text-xs text-on-surface-variant whitespace-nowrap">
                          {item.views} views · {item.saves} saves
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                <div className="bg-primary-container/60 border border-primary/30 rounded-xl p-3.5 flex items-center justify-between">
                  <div>
                    <span className="font-body text-xs text-on-surface-variant">Available Balance</span>
                    <div className="font-headline text-2xl text-on-surface tabular-nums">$1,240.00</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveSheet(null)}
                    className="px-4 py-2 rounded-full bg-primary text-on-primary font-label text-xs font-semibold hover:bg-secondary transition-colors"
                  >
                    Withdraw
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div className="bg-surface border border-outline-variant rounded-xl p-3">
                    <span className="font-body text-xs text-on-surface-variant">Pending Payout</span>
                    <div className="font-headline text-lg text-on-surface mt-0.5 tabular-nums">$780.00</div>
                  </div>
                  <div className="bg-surface border border-outline-variant rounded-xl p-3">
                    <span className="font-body text-xs text-on-surface-variant">Lifetime Earnings</span>
                    <div className="font-headline text-lg text-on-surface mt-0.5 tabular-nums">$18,095</div>
                  </div>
                </div>

                <p className="font-body text-xs text-on-surface-variant bg-surface border border-outline-variant rounded-xl px-3 py-2">
                  Marketplace sales have <strong className="text-on-surface">0% seller fees</strong>. Auction consignments carry a 5% fee (capped at $500).
                </p>

                <div>
                  <h3 className="font-label text-xs text-on-surface-variant mb-2">Recent Payouts</h3>
                  <div className="bg-surface border border-outline-variant rounded-xl divide-y divide-outline-variant">
                    {[
                      { label: 'X-Men #1 (Auction)', date: '1 week ago', amount: '+$2,375.00' },
                      { label: 'Crystal Peak #4 (Marketplace)', date: '3 days ago', amount: '+$215.00' },
                    ].map((tx) => (
                      <div key={tx.label} className="px-3 py-2.5 flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <div className="font-body text-sm text-on-surface truncate">{tx.label}</div>
                          <div className="font-body text-[11px] text-on-surface-variant">{tx.date}</div>
                        </div>
                        <span className="font-label text-sm text-success font-semibold whitespace-nowrap">{tx.amount}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}