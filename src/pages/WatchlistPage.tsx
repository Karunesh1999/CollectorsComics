import { Link } from 'react-router-dom';
import Header from '../components/layout/Header';
import PageMain from '../components/layout/PageMain';
import Icon from '../components/ui/Icon';
import Badge from '../components/ui/Badge';
import { COMICS } from '../data/comics';
import { AUCTION_LOTS } from '../data/auctions';
import { useWatchlist } from '../context/WatchlistContext';
import { formatPrice } from '../utils/format';

const removeBtn =
  'w-9 h-9 rounded-full bg-surface-container text-on-surface-variant hover:text-on-surface flex items-center justify-center shrink-0';

export default function WatchlistPage() {
  const { saved, followedLots, toggleSaved, unfollowLot } = useWatchlist();
  const comics = saved.map((id) => COMICS.find((c) => c.id === id)).filter((c) => !!c);
  const lots = followedLots.map((id) => AUCTION_LOTS.find((l) => l.id === id)).filter((l) => !!l);
  const total = comics.length + lots.length;

  return (
    <>
      <Header>
        <h1 className="font-headline text-headline-md text-on-surface">Watchlist</h1>
        <span className="font-label text-label-md px-gutter-md py-0.5 rounded-full bg-surface-container text-on-surface tabular-nums">
          {total} {total === 1 ? 'item' : 'items'}
        </span>
      </Header>

      <PageMain>
        {comics.length > 0 && (
          <section aria-label="Saved Comics" className="flex flex-col gap-gutter-md">
            <h2 className="font-headline text-title-md text-on-surface">Saved Comics</h2>
            <div className="flex flex-col gap-gutter-sm">
              {comics.map((c) => (
                <article key={c.id} className="bg-surface-card border border-outline-variant rounded-lg p-gutter-sm flex items-center gap-gutter-md">
                  <Link to={`/comic/${c.id}`} className="shrink-0">
                    <img src={c.image} alt={`${c.title} ${c.issue}`} className="w-16 aspect-[2/3] object-cover rounded-sm" />
                  </Link>
                  <div className="flex-1 min-w-0 flex flex-col gap-0.5">
                    <span className="font-body text-body-sm text-on-surface-variant">
                      {c.publisher === 'Marvel' ? 'Marvel' : c.publisher} • {c.grade}
                    </span>
                    <Link to={`/comic/${c.id}`} className="font-title text-title-sm text-on-surface truncate">
                      {c.title} {c.issue}
                    </Link>
                    <span className="font-label text-label-lg text-on-surface tabular-nums pt-0.5">{formatPrice(c.price)}</span>
                  </div>
                  <button type="button" aria-label={`Remove ${c.title} ${c.issue} from watchlist`} onClick={() => toggleSaved(c.id)} className={removeBtn}>
                    <Icon name="bookmark_remove" className="text-title-sm" />
                  </button>
                </article>
              ))}
            </div>
          </section>
        )}

        {lots.length > 0 && (
          <section aria-label="Following Auctions" className="flex flex-col gap-gutter-md">
            <h2 className="font-headline text-title-md text-on-surface">Following Auctions</h2>
            <div className="flex flex-col gap-gutter-sm">
              {lots.map((l) => (
                <article key={l.id} className="bg-surface-card border border-outline-variant rounded-lg p-gutter-sm flex items-center gap-gutter-md">
                  <Link to="/auctions" className="shrink-0">
                    <img src={l.image} alt={l.title} className="w-16 aspect-[2/3] object-cover rounded-sm" />
                  </Link>
                  <div className="flex-1 min-w-0 flex flex-col gap-0.5">
                    <div>
                      <Badge tone="warning">{l.timeLeft} left</Badge>
                    </div>
                    <Link to="/auctions" className="font-title text-title-sm text-on-surface truncate">
                      {l.title}
                    </Link>
                    <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
                      Current bid: {formatPrice(l.currentBid)} • {l.bids} bids
                    </span>
                  </div>
                  <button type="button" aria-label="Unfollow auction" onClick={() => unfollowLot(l.id)} className={removeBtn}>
                    <Icon name="close" className="text-title-sm" />
                  </button>
                </article>
              ))}
            </div>
          </section>
        )}

        {total === 0 && (
          <section className="bg-surface-card border border-outline-variant rounded-xl p-gutter-xl flex flex-col items-center text-center gap-gutter-md">
            <span className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant">
              <Icon name="bookmarks" className="text-headline-md" />
            </span>
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-title-md text-on-surface">Your Watchlist is Empty</h2>
              <p className="font-body text-body-md text-on-surface-variant">Save key issues and follow weekly auctions to track prices here.</p>
            </div>
            <Link
              to="/marketplace"
              className="inline-flex items-center justify-center px-gutter-xl py-gutter-md rounded-md bg-primary text-on-primary font-label text-label-lg hover:bg-secondary"
            >
              Explore Marketplace
            </Link>
          </section>
        )}
      </PageMain>
    </>
  );
}
