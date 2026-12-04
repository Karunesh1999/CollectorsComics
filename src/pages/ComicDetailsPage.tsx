import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Header from '../components/layout/Header';
import PageMain from '../components/layout/PageMain';
import IconButton from '../components/ui/IconButton';
import Icon from '../components/ui/Icon';
import Badge from '../components/ui/Badge';
import { getComic } from '../data/comics';
import { IMAGES } from '../data/images';
import { useWatchlist } from '../context/WatchlistContext';
import { ERA_LABELS, formatPrice, gradeTone } from '../utils/format';

const secondaryBtn =
  'py-gutter-md px-gutter-md rounded-md bg-surface-card border border-outline-variant text-on-surface font-label text-label-lg hover:bg-surface-container transition-colors duration-state-change';

export default function ComicDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const comic = getComic(id);
  const { isFavorite, toggleFavorite, isSaved, toggleSaved } = useWatchlist();
  const [selected, setSelected] = useState(0);
  const [zoomed, setZoomed] = useState(false);

  if (!comic) {
    return (
      <PageMain>
        <p className="font-body text-body-md text-on-surface-variant">Comic not found.</p>
        <Link to="/marketplace" className="font-label text-label-lg text-on-surface underline">
          Back to Marketplace
        </Link>
      </PageMain>
    );
  }

  const gallery = [comic.image, IMAGES.crystal, IMAGES.batman];
  const cover = gallery[selected];
  const saved = isSaved(comic.id);
  const specs: [string, string][] = [
    ['Series', comic.title],
    ['Issue Number', comic.issue],
    ['Publisher', comic.publisher === 'Marvel' ? 'Marvel Comics' : comic.publisher],
    ['Year', String(comic.year)],
    ['Status', comic.graded ? `Graded (${comic.grade})` : `Raw (${comic.grade.replace('Raw ', '')})`],
    ['Cert Number', comic.certNumber ?? '—'],
  ];

  return (
    <>
      <Header>
        <IconButton icon="arrow_back" label="Back" onClick={() => navigate(-1)} />
        <span className="font-title text-title-sm text-on-surface truncate">Comic Details</span>
        <div className="flex items-center gap-gutter-sm">
          <IconButton
            icon={isFavorite(comic.id) ? 'favorite' : 'favorite_border'}
            label="Add to favorites"
            active={isFavorite(comic.id)}
            onClick={() => toggleFavorite(comic.id)}
          />
          <IconButton icon="share" label="Share comic" onClick={() => navigator.share?.({ title: comic.title, url: location.href }).catch(() => undefined)} />
        </div>
      </Header>

      <PageMain>
        {/* Gallery */}
        <section aria-label="Comic cover gallery" className="flex flex-col gap-gutter-md">
          <div className="relative bg-surface-card border border-outline-variant rounded-xl p-gutter-lg flex items-center justify-center">
            <img src={cover} alt={`${comic.title} ${comic.issue} cover`} className="w-56 aspect-[2/3] object-cover rounded border border-outline-variant" />
            <button
              type="button"
              aria-label="Zoom comic cover"
              onClick={() => setZoomed(true)}
              className="absolute bottom-gutter-md right-gutter-md inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-surface-card border border-outline-variant text-on-surface font-label text-label-sm"
            >
              <Icon name="zoom_in" className="text-body-md" />
              Zoom
            </button>
          </div>
          <div className="flex items-center justify-center gap-gutter-sm">
            {gallery.map((src, i) => (
              <button
                key={src}
                type="button"
                aria-label={['Front cover', 'Slab label view', 'Back cover view'][i]}
                onClick={() => setSelected(i)}
                className={`w-14 aspect-[2/3] rounded-sm overflow-hidden bg-surface-card ${
                  i === selected ? 'border-2 border-primary' : 'border border-outline-variant opacity-75 hover:opacity-100'
                }`}
              >
                <img src={src} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </section>

        {/* Title & price */}
        <section aria-label="Pricing and title" className="flex flex-col gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm">
            <Badge tone={gradeTone(comic.grade)}>{comic.grade}</Badge>
            <Badge>{ERA_LABELS[comic.era]}</Badge>
            {comic.graded && <Badge tone="success">White Pages</Badge>}
          </div>
          <h1 className="font-headline text-headline-lg text-on-surface">
            {comic.title} {comic.issue}
          </h1>
          <p className="font-body text-body-md text-on-surface-variant">
            {comic.publisher === 'Marvel' ? 'Marvel Comics' : comic.publisher} • {comic.year}
            {comic.note ? ` • ${comic.note}` : ''}
          </p>
          <div className="mt-gutter-xs bg-surface-card border border-outline-variant rounded-lg p-gutter-lg flex items-center justify-between">
            <div className="flex flex-col gap-0.5">
              <span className="font-label text-label-sm text-on-surface-variant">Buy Now Price</span>
              <span className="font-headline text-display-sm text-on-surface tabular-nums">{formatPrice(comic.price)}</span>
            </div>
            <div className="flex flex-col items-end gap-0.5">
              <span className="font-label text-label-sm text-on-surface">Insured Shipping</span>
              <span className="font-body text-body-sm text-on-surface-variant">$14.50 • Ships in 2 days</span>
            </div>
          </div>
        </section>

        {/* Actions */}
        <section aria-label="Purchase actions" className="flex flex-col gap-gutter-sm">
          <button
            type="button"
            className="w-full py-gutter-md px-gutter-xl rounded-md bg-primary text-on-primary font-label text-label-lg hover:bg-secondary transition-colors duration-state-change"
          >
            Buy Now — {formatPrice(comic.price)}
          </button>
          <div className="grid grid-cols-2 gap-gutter-sm">
            <button
              type="button"
              onClick={() => toggleSaved(comic.id)}
              className={`${secondaryBtn} ${saved ? '!bg-secondary !border-primary' : ''}`}
            >
              {saved ? 'Saved in Watchlist' : 'Add to Watchlist'}
            </button>
            <button type="button" className={secondaryBtn}>
              Contact Seller
            </button>
          </div>
        </section>

        {/* Specs */}
        <section aria-label="Comic specifications" className="bg-surface-card border border-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
          <h2 className="font-headline text-title-md text-on-surface">Item Specifications</h2>
          <dl className="grid grid-cols-2 gap-y-gutter-md gap-x-gutter-lg">
            {specs.map(([k, v]) => (
              <div key={k} className="flex flex-col gap-0.5">
                <dt className="font-body text-body-sm text-on-surface-variant">{k}</dt>
                <dd className="font-title text-title-sm text-on-surface tabular-nums">{v}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Notes */}
        <section aria-label="Description" className="bg-surface-card border border-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-title-md text-on-surface">Condition &amp; Notes</h2>
          <p className="font-body text-body-md text-on-surface-variant text-pretty">
            {comic.description ?? 'Carefully inspected and graded. Ships boxed and double-padded with full insurance.'}
          </p>
        </section>

        {/* Seller */}
        <section aria-label="Seller information" className="bg-surface-card border border-outline-variant rounded-lg p-gutter-md flex items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-md">
            <img src={IMAGES.avatar} alt="Metro Comic Vault" className="w-11 h-11 rounded-full object-cover border border-outline-variant" />
            <div className="flex flex-col gap-0.5">
              <span className="font-title text-title-sm text-on-surface">Metro Comic Vault</span>
              <span className="font-body text-body-sm text-on-surface-variant">Verified Seller • 100% Positive</span>
            </div>
          </div>
          <Link to="/marketplace" className="font-label text-label-md px-gutter-md py-gutter-xs rounded-full bg-surface-container text-on-surface hover:bg-outline-variant">
            View Shop
          </Link>
        </section>
      </PageMain>

      {/* Zoom modal */}
      {zoomed && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Zoomed comic cover"
          className="fixed inset-0 z-50 bg-surface-card flex flex-col items-center justify-center p-page-margin"
        >
          <button
            type="button"
            aria-label="Close zoom"
            onClick={() => setZoomed(false)}
            className="self-end mb-gutter-md w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-on-surface"
          >
            <Icon name="close" className="text-title-md" />
          </button>
          <img src={cover} alt="Zoomed cover" className="max-h-[75vh] w-auto rounded-lg border border-outline-variant object-contain" />
        </div>
      )}
    </>
  );
}
