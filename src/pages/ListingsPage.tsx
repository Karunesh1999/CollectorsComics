import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/layout/Header';
import PageMain from '../components/layout/PageMain';
import Icon from '../components/ui/Icon';
import Badge from '../components/ui/Badge';
import Tabs from '../components/ui/Tabs';
import { getImage } from '../data/images';
import { formatPrice } from '../utils/format';

type ListingTab = 'active' | 'sold' | 'drafts';

const MOCK_LISTINGS = [
  { id: '1', title: 'Amazing Spider-Man', issue: '#300', publisher: 'Marvel', grade: 'CGC 9.8', price: 1450, image: getImage('marketplace', 49), views: 342, saves: 28, status: 'active' as const, listedDate: '2 days ago', soldDate: '' },
  { id: '2', title: 'Uncanny X-Men', issue: '#12', publisher: 'Marvel', grade: 'CGC 8.0', price: 780, image: getImage('weekly_auctions', 66), views: 215, saves: 15, status: 'active' as const, listedDate: '3 days ago', soldDate: '' },
  { id: '3', title: 'Batman: Year One', issue: '#404', publisher: 'DC Comics', grade: 'CGC 9.4', price: 295, image: getImage('marketplace', 1), views: 189, saves: 12, status: 'active' as const, listedDate: '5 days ago', soldDate: '' },
  { id: '4', title: 'Harbor Mystery', issue: '#12', publisher: 'Quality', grade: 'CBCS 7.5', price: 620, image: getImage('weekly_auctions', 21), views: 156, saves: 9, status: 'active' as const, listedDate: '1 week ago', soldDate: '' },
  { id: '5', title: 'Nebula Drift', issue: '#1', publisher: 'Image', grade: 'Raw NM', price: 48, image: getImage('marketplace', 25), views: 89, saves: 5, status: 'active' as const, listedDate: '1 week ago', soldDate: '' },
  { id: '6', title: 'Crystal Peak', issue: '#4', publisher: 'Marvel', grade: 'CGC 9.2', price: 215, image: getImage('marketplace', 14), views: 124, saves: 8, status: 'sold' as const, listedDate: '2 weeks ago', soldDate: 'Sold 3 days ago' },
  { id: '7', title: 'X-Men #1', issue: '#1', publisher: 'Marvel', grade: 'CGC 9.6', price: 2500, image: getImage('featured_auction', 30), views: 456, saves: 42, status: 'sold' as const, listedDate: '3 weeks ago', soldDate: 'Sold 1 week ago' },
  { id: '8', title: 'Green Lantern', issue: '#76', publisher: 'DC Comics', grade: 'CGC 9.0', price: 890, image: getImage('marketplace', 35), views: 0, saves: 0, status: 'draft' as const, listedDate: '', soldDate: '' },
];

export default function ListingsPage() {
  const navigate = useNavigate();
  const [tab, setTab] = useState<ListingTab>('active');
  const [listings, setListings] = useState(MOCK_LISTINGS);

  const activeListings = listings.filter((l) => l.status === 'active');
  const soldListings = listings.filter((l) => l.status === 'sold');
  const drafts = listings.filter((l) => l.status === 'draft');

  const displayedListings = tab === 'active' ? activeListings : tab === 'sold' ? soldListings : drafts;

  const deleteListing = (id: string) => {
    setListings((prev) => prev.filter((l) => l.id !== id));
  };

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
          <h1 className="font-headline text-xl sm:text-2xl text-on-surface">My Listings</h1>
        </div>
        <button
          type="button"
          className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-primary text-on-primary font-label text-sm hover:bg-secondary transition-colors"
        >
          + Add New
        </button>
      </Header>

      <PageMain className="pb-8">
        <Tabs
          size="lg"
          value={tab}
          onChange={setTab}
          tabs={[
            { value: 'active', label: `Active (${activeListings.length})` },
            { value: 'sold', label: `Sold (${soldListings.length})` },
            { value: 'drafts', label: `Drafts (${drafts.length})` },
          ]}
        />

        {displayedListings.length === 0 ? (
          <div className="bg-surface-card border border-outline-variant rounded-2xl p-5 sm:p-6 text-center flex flex-col items-center gap-3">
            <Icon name="inventory_2" className="text-3xl text-on-surface-variant" />
            <p className="font-body text-base text-on-surface-variant">
              {tab === 'active'
                ? 'No active listings yet.'
                : tab === 'sold'
                ? 'No sold items yet.'
                : 'No drafts saved.'}
            </p>
            {tab === 'active' && (
              <button
                type="button"
                className="mt-2 px-5 py-2.5 rounded-lg bg-primary text-on-primary font-label text-base hover:bg-secondary transition-colors"
              >
                Create Your First Listing
              </button>
            )}
          </div>
        ) : (
          <section
            aria-label={tab === 'active' ? 'Active Listings' : tab === 'sold' ? 'Sold Listings' : 'Drafts'}
            className="flex flex-col gap-3 sm:gap-4"
          >
            {displayedListings.map((listing) => (
              <article
                key={listing.id}
                className="bg-surface-card border border-outline-variant rounded-2xl p-3 sm:p-4 flex items-start gap-3 sm:gap-4"
              >
                <img
                  src={listing.image}
                  alt={`${listing.title} ${listing.issue}`}
                  className="w-16 sm:w-20 aspect-[2/3] object-cover rounded-lg border border-outline-variant shrink-0"
                />
                <div className="flex-1 min-w-0 flex flex-col gap-1 sm:gap-1.5">
                  <div className="flex items-center justify-between gap-2">
                    {tab === 'sold' ? (
                      <Badge tone="primary">{listing.status.toUpperCase()}</Badge>
                    ) : tab === 'drafts' ? (
                      <Badge tone="warning">DRAFT</Badge>
                    ) : (
                      <Badge tone="success">LIVE</Badge>
                    )}
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        aria-label="Edit listing"
                        className="p-1.5 sm:p-2 rounded-full hover:bg-surface-container text-on-surface-variant hover:text-on-surface transition-colors"
                      >
                        <Icon name="edit" className="text-lg" />
                      </button>
                      <button
                        type="button"
                        aria-label="Delete listing"
                        onClick={() => deleteListing(listing.id)}
                        className="p-1.5 sm:p-2 rounded-full hover:bg-surface-container text-on-surface-variant hover:text-on-surface transition-colors"
                      >
                        <Icon name="delete" className="text-lg" />
                      </button>
                    </div>
                  </div>

                  <h2 className="font-headline text-base sm:text-lg text-on-surface truncate">
                    {listing.title} {listing.issue}
                  </h2>

                  <div className="flex items-center justify-between">
                    <span className="font-body text-sm text-on-surface-variant">{listing.grade} • {listing.publisher}</span>
                    <span className="font-headline text-lg sm:text-xl text-on-surface tabular-nums">
                      {formatPrice(listing.price)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-0.5 text-on-surface-variant">
                    {tab === 'active' && (
                      <>
                        <div className="flex items-center gap-2 sm:gap-4 min-w-0">
                          <span className="font-body text-[11px] sm:text-sm flex items-center gap-1 whitespace-nowrap">
                            <Icon name="visibility" className="text-[13px] sm:text-sm" /> {listing.views} views
                          </span>
                          <span className="font-body text-[11px] sm:text-sm flex items-center gap-1 whitespace-nowrap">
                            <Icon name="bookmark_border" className="text-[13px] sm:text-sm" /> {listing.saves} saves
                          </span>
                        </div>
                        <span className="font-body text-[11px] sm:text-sm whitespace-nowrap shrink-0">{listing.listedDate}</span>
                      </>
                    )}
                    {tab === 'sold' && (
                      <span className="font-body text-xs sm:text-sm">{listing.soldDate}</span>
                    )}
                    {tab === 'drafts' && (
                      <button
                        type="button"
                        className="font-label text-sm text-primary hover:underline"
                      >
                        Publish Listing
                      </button>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </section>
        )}
      </PageMain>
    </>
  );
}