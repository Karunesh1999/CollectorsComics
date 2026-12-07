import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/layout/Header';
import PageMain from '../components/layout/PageMain';
import Icon from '../components/ui/Icon';
import Badge from '../components/ui/Badge';
import Tabs from '../components/ui/Tabs';
import Select from '../components/ui/Select';
import { getImage } from '../data/images';
import { formatPrice } from '../utils/format';

type ListingTab = 'active' | 'sold' | 'drafts';
type ListingStatus = 'active' | 'sold' | 'draft';

interface ListingItem {
  id: string;
  title: string;
  issue: string;
  publisher: string;
  grade: string;
  price: number;
  image: string;
  views: number;
  saves: number;
  status: ListingStatus;
  listedDate: string;
  soldDate: string;
}

const MOCK_LISTINGS: ListingItem[] = [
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
  const [listings, setListings] = useState<ListingItem[]>(MOCK_LISTINGS);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [issue, setIssue] = useState('');
  const [publisher, setPublisher] = useState('Marvel');
  const [grade, setGrade] = useState('CGC 9.8');
  const [price, setPrice] = useState('');
  const [sellMode, setSellMode] = useState<'marketplace' | 'consign'>('marketplace');

  const activeListings = listings.filter((l) => l.status === 'active');
  const soldListings = listings.filter((l) => l.status === 'sold');
  const drafts = listings.filter((l) => l.status === 'draft');

  const displayedListings = tab === 'active' ? activeListings : tab === 'sold' ? soldListings : drafts;

  const deleteListing = (id: string) => {
    setListings((prev) => prev.filter((l) => l.id !== id));
  };

  const resetForm = () => {
    setEditingId(null);
    setTitle('');
    setIssue('');
    setPublisher('Marvel');
    setGrade('CGC 9.8');
    setPrice('');
    setSellMode('marketplace');
  };

  const openAddModal = () => {
    resetForm();
    setIsAddOpen(true);
  };

  const openEditModal = (listing: ListingItem) => {
    setEditingId(listing.id);
    setTitle(listing.title);
    setIssue(listing.issue);
    setPublisher(listing.publisher);
    setGrade(listing.grade);
    setPrice(String(listing.price));
    setIsAddOpen(true);
  };

  const handleCreateListing = (status: 'active' | 'draft') => {
    const trimmedTitle = title.trim();
    const numericPrice = Number(price);
    if (!trimmedTitle || !Number.isFinite(numericPrice) || numericPrice <= 0) return;

    const normalizedIssue = issue.trim()
      ? issue.trim().startsWith('#')
        ? issue.trim()
        : `#${issue.trim()}`
      : '#1';

    if (editingId) {
      setListings((prev) =>
        prev.map((item) =>
          item.id === editingId
            ? {
                ...item,
                title: trimmedTitle,
                issue: normalizedIssue,
                publisher,
                grade,
                price: numericPrice,
              }
            : item
        )
      );
      resetForm();
      setIsAddOpen(false);
      return;
    }

    const newItem: ListingItem = {
      id: String(Date.now()),
      title: trimmedTitle,
      issue: normalizedIssue,
      publisher,
      grade,
      price: numericPrice,
      image: getImage('marketplace', (listings.length % 5) + 1),
      views: 0,
      saves: 0,
      status,
      listedDate: status === 'active' ? 'Just now' : '',
      soldDate: '',
    };

    setListings((prev) => [newItem, ...prev]);
    setTab(status === 'active' ? 'active' : 'drafts');
    resetForm();
    setIsAddOpen(false);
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
          onClick={openAddModal}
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
                onClick={openAddModal}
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
                className="bg-surface-card border border-outline-variant rounded-md p-3 sm:p-4 flex items-stretch gap-3 sm:gap-4 hover:border-outline transition-colors duration-state-change"
              >
                <img
                  src={listing.image}
                  alt={`${listing.title} ${listing.issue}`}
                  className="w-20 sm:w-24 aspect-[3/4] object-cover rounded-sm border border-outline-variant shrink-0 self-center bg-surface-container"
                />
                <div className="flex-1 min-w-0 flex flex-col justify-between gap-1.5">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      {tab === 'sold' ? (
                        <Badge tone="primary">{listing.status.toUpperCase()}</Badge>
                      ) : tab === 'drafts' ? (
                        <Badge tone="warning">DRAFT</Badge>
                      ) : (
                        <Badge tone="success">LIVE</Badge>
                      )}
                      {tab !== 'sold' && (
                        <div className="flex items-center gap-0.5 shrink-0">
                          <button
                            type="button"
                            aria-label="Edit listing"
                            onClick={() => openEditModal(listing)}
                            className="p-1.5 rounded-full hover:bg-surface-container text-on-surface-variant hover:text-on-surface transition-colors"
                          >
                            <Icon name="edit" className="text-base sm:text-lg" />
                          </button>
                          <button
                            type="button"
                            aria-label="Delete listing"
                            onClick={() => deleteListing(listing.id)}
                            className="p-1.5 rounded-full hover:bg-surface-container text-on-surface-variant hover:text-error transition-colors"
                          >
                            <Icon name="delete" className="text-base sm:text-lg" />
                          </button>
                        </div>
                      )}
                    </div>

                    <h2 className="font-headline text-sm sm:text-base text-on-surface truncate mt-1">
                      {listing.title} {listing.issue}
                    </h2>

                    <div className="flex items-baseline justify-between gap-2 mt-0.5">
                      <span className="font-body text-xs sm:text-sm text-on-surface-variant truncate">
                        {listing.grade} • {listing.publisher}
                      </span>
                      <span className="font-headline text-base sm:text-lg text-on-surface tabular-nums shrink-0">
                        {formatPrice(listing.price)}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-outline-variant/60 text-on-surface-variant">
                    {tab === 'active' && (
                      <>
                        <div className="flex items-center gap-2 sm:gap-4 min-w-0">
                          <span className="font-body text-[11px] sm:text-xs flex items-center gap-1 whitespace-nowrap">
                            <Icon name="visibility" className="text-[13px] sm:text-sm" /> {listing.views} views
                          </span>
                          <span className="font-body text-[11px] sm:text-xs flex items-center gap-1 whitespace-nowrap">
                            <Icon name="bookmark_border" className="text-[13px] sm:text-sm" /> {listing.saves} saves
                          </span>
                        </div>
                        <span className="font-body text-[11px] sm:text-xs whitespace-nowrap shrink-0">{listing.listedDate}</span>
                      </>
                    )}
                    {tab === 'sold' && (
                      <span className="font-body text-xs sm:text-sm">{listing.soldDate}</span>
                    )}
                    {tab === 'drafts' && (
                      <button
                        type="button"
                        className="font-label text-xs sm:text-sm text-primary hover:underline"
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

      {isAddOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="add-listing-title"
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 backdrop-blur-xs p-0 sm:p-4"
        >
          <div className="no-scrollbar w-full max-w-md bg-surface-card border border-outline-variant rounded-t-2xl sm:rounded-2xl p-4 sm:p-5 shadow-xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h2 id="add-listing-title" className="font-headline text-lg text-on-surface">
                {editingId ? 'Edit Listing' : 'Add New Listing'}
              </h2>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => {
                  resetForm();
                  setIsAddOpen(false);
                }}
                className="p-1.5 rounded-full hover:bg-surface-container text-on-surface-variant hover:text-on-surface transition-colors"
              >
                <Icon name="close" className="text-xl" />
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleCreateListing('active');
              }}
              className="flex flex-col gap-3"
            >
              <div>
                <label htmlFor="comic-title" className="block font-label text-xs text-on-surface-variant mb-1">
                  Comic Title *
                </label>
                <input
                  id="comic-title"
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Amazing Spider-Man"
                  className="w-full px-3 py-2 rounded-lg bg-surface border border-outline-variant text-on-surface font-body text-sm focus:outline-none focus:border-on-surface"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="comic-issue" className="block font-label text-xs text-on-surface-variant mb-1">
                    Issue #
                  </label>
                  <input
                    id="comic-issue"
                    type="text"
                    value={issue}
                    onChange={(e) => setIssue(e.target.value)}
                    placeholder="#300"
                    className="w-full px-3 py-2 rounded-lg bg-surface border border-outline-variant text-on-surface font-body text-sm focus:outline-none focus:border-on-surface"
                  />
                </div>
                <div>
                  <label htmlFor="comic-price" className="block font-label text-xs text-on-surface-variant mb-1">
                    Price (USD) *
                  </label>
                  <input
                    id="comic-price"
                    type="number"
                    min="1"
                    step="1"
                    required
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="450"
                    className="w-full px-3 py-2 rounded-lg bg-surface border border-outline-variant text-on-surface font-body text-sm focus:outline-none focus:border-on-surface"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="comic-publisher" className="block font-label text-xs text-on-surface-variant mb-1">
                    Publisher
                  </label>
                  <Select
                    id="comic-publisher"
                    value={publisher}
                    onChange={setPublisher}
                    options={[
                      { value: 'Marvel', label: 'Marvel' },
                      { value: 'DC Comics', label: 'DC Comics' },
                      { value: 'Image', label: 'Image' },
                      { value: 'Dark Horse', label: 'Dark Horse' },
                      { value: 'IDW', label: 'IDW' },
                      { value: 'Quality', label: 'Quality' },
                    ]}
                  />
                </div>
                <div>
                  <label htmlFor="comic-grade" className="block font-label text-xs text-on-surface-variant mb-1">
                    Grade / Condition
                  </label>
                  <Select
                    id="comic-grade"
                    value={grade}
                    onChange={setGrade}
                    options={[
                      { value: 'CGC 9.8', label: 'CGC 9.8' },
                      { value: 'CGC 9.6', label: 'CGC 9.6' },
                      { value: 'CGC 9.4', label: 'CGC 9.4' },
                      { value: 'CGC 9.2', label: 'CGC 9.2' },
                      { value: 'CGC 9.0', label: 'CGC 9.0' },
                      { value: 'CGC 8.0', label: 'CGC 8.0' },
                      { value: 'CBCS 7.5', label: 'CBCS 7.5' },
                      { value: 'Raw NM', label: 'Raw NM' },
                      { value: 'Raw VF', label: 'Raw VF' },
                    ]}
                  />
                </div>
              </div>

              <div>
                <span className="block font-label text-xs text-on-surface-variant mb-1.5">
                  Selling Format
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setSellMode('marketplace')}
                    className={`p-2.5 rounded-xl border text-left transition-colors ${
                      sellMode === 'marketplace'
                        ? 'border-primary bg-primary-container/60 text-on-surface'
                        : 'border-outline-variant bg-surface text-on-surface-variant'
                    }`}
                  >
                    <div className="font-label text-xs font-semibold">Marketplace</div>
                    <div className="font-body text-[11px] opacity-80">0% seller fee</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSellMode('consign')}
                    className={`p-2.5 rounded-xl border text-left transition-colors ${
                      sellMode === 'consign'
                        ? 'border-primary bg-primary-container/60 text-on-surface'
                        : 'border-outline-variant bg-surface text-on-surface-variant'
                    }`}
                  >
                    <div className="font-label text-xs font-semibold">Auction Consign</div>
                    <div className="font-body text-[11px] opacity-80">5% fee ($500 cap)</div>
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-2">
                {!editingId && (
                  <button
                    type="button"
                    onClick={() => handleCreateListing('draft')}
                    className="flex-1 py-2.5 rounded-full border border-outline-variant bg-surface text-on-surface font-label text-sm hover:bg-surface-container transition-colors"
                  >
                    Save Draft
                  </button>
                )}
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-full bg-primary text-on-primary font-label text-sm hover:bg-secondary transition-colors"
                >
                  {editingId ? 'Save Changes' : 'Publish Listing'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}