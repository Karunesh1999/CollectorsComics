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
              <div key={stat.label} className="bg-surface-card border border-outline-variant rounded-xl p-3 sm:p-4 flex flex-col items-center gap-1 sm:gap-1.5">
                <Icon name={stat.icon} className="text-on-surface-variant text-xl" />
                <span className="font-headline text-xl sm:text-2xl text-on-surface tabular-nums">{stat.value}</span>
                <span className="font-label text-xs text-on-surface-variant text-center leading-tight">{stat.label}</span>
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
    </>
  );
}