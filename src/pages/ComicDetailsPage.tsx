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
import { useOrders } from '../context/OrdersContext';




const secondaryBtn =
  'py-gutter-md px-gutter-md rounded-md bg-surface-card border border-outline-variant text-on-surface font-label text-label-lg hover:bg-surface-container transition-colors duration-state-change';

const SHIPPING_COST = 14.5;

const PAYMENT_METHODS = [
  { id: 'card', label: 'Credit / Debit Card', desc: 'Visa, Mastercard, RuPay', icon: 'credit_card' },
  { id: 'upi', label: 'UPI', desc: 'Google Pay, PhonePe, Paytm', icon: 'account_balance_wallet' },
  { id: 'cod', label: 'Cash on Delivery', desc: 'Pay when your comic arrives', icon: 'payments' },
] as const;

export default function ComicDetailsPage() {
  const { addOrder } = useOrders();
  const { id } = useParams();
  const navigate = useNavigate();
  const comic = getComic(id);
  const { isFavorite, toggleFavorite, isSaved, toggleSaved } = useWatchlist();

  const [selected, setSelected] = useState(0);
  const [zoomed, setZoomed] = useState(false);

  // Buy Now & Checkout states
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [shareCopied, setShareCopied] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [contactMessage, setContactMessage] = useState('');
  const [contactSent, setContactSent] = useState(false);

  const handleShare = async () => {
    const shareUrl = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${comic?.title ?? 'Comic'} ${comic?.issue ?? ''}`.trim(),
          text: `Check out ${comic?.title ?? 'this comic'} ${comic?.issue ?? ''} on Collectors Comics`.trim(),
          url: shareUrl,
        });
        return;
      } catch (err) {
        if ((err as Error)?.name === 'AbortError') return;
      }
    }

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareUrl);
      } else {
        const el = document.createElement('textarea');
        el.value = shareUrl;
        el.style.position = 'fixed';
        el.style.opacity = '0';
        document.body.appendChild(el);
        el.select();
        document.execCommand('copy');
        document.body.removeChild(el);
      }
      setShareCopied(true);
      setTimeout(() => setShareCopied(false), 2000);
    } catch {
      // Ignore clipboard errors
    }
  };
  const [paymentType, setPaymentType] = useState<string | null>(null);
  const [orderConfirmed, setOrderConfirmed] = useState(false);
  const [orderId, setOrderId] = useState('');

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
  const totalAmount = comic.price + SHIPPING_COST;

  const specs: [string, string][] = [
    ['Series', comic.title],
    ['Issue Number', comic.issue],
    ['Publisher', comic.publisher === 'Marvel' ? 'Marvel Comics' : comic.publisher],
    ['Year', String(comic.year)],
    ['Status', comic.graded ? `Graded (${comic.grade})` : `Raw (${comic.grade.replace('Raw ', '')})`],
    ['Cert Number', comic.certNumber ?? '—'],
  ];

  const handleOpenCheckout = () => {
    setPaymentType(null);
    setOrderConfirmed(false);
    setCheckoutOpen(true);
  };

  const handleCloseCheckout = () => {
    setCheckoutOpen(false);
    setPaymentType(null);
    setOrderConfirmed(false);
  };

  const handleConfirmOrder = () => {
    const randomId = `CC-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const now = new Date();
    const todayStr = now.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
    const timeStr = now.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });

    const estDate = new Date(now);
    estDate.setDate(estDate.getDate() + 4);
    const estStr = estDate.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });

    addOrder({
      id: `ord-${Date.now()}`,
      orderNumber: randomId,
      comicTitle: `${comic.title} ${comic.issue}`,
      grade: comic.grade,
      image: comic.image,
      price: totalAmount,
      orderDate: todayStr,
      estimatedDelivery: estStr,
      status: 'confirmed',
      carrier: 'FedEx Priority',
      trackingNumber: `FX${Math.floor(1000000000 + Math.random() * 9000000000)}`,
      trackingSteps: [
        { label: 'Order Confirmed', date: `${todayStr}, ${timeStr}`, completed: true },
        { label: 'Slab Packed & Insured', date: 'In Progress', completed: false },
        { label: 'Shipped via FedEx', date: 'Pending', completed: false },
        { label: 'Out for Delivery', date: 'Pending', completed: false },
        { label: 'Delivered', date: `Expected ${estStr}`, completed: false },
      ],
    });

    setOrderId(randomId);
    setOrderConfirmed(true);
  };

  const selectedMethodLabel =
    PAYMENT_METHODS.find((m) => m.id === paymentType)?.label ?? '';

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
          <IconButton
            icon={shareCopied ? 'check' : 'share'}
            label="Share comic"
            onClick={handleShare}
          />
        </div>
      </Header>

      {shareCopied && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 px-3.5 py-1.5 rounded-full bg-on-surface text-surface font-label text-xs shadow-md">
          Link copied to clipboard
        </div>
      )}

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
                className={`w-14 aspect-[2/3] rounded-sm overflow-hidden bg-surface-card ${i === selected ? 'border-2 border-primary' : 'border border-outline-variant opacity-75 hover:opacity-100'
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
            onClick={handleOpenCheckout}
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
            <button
              type="button"
              onClick={() => {
                setContactSent(false);
                setContactOpen(true);
              }}
              className={secondaryBtn}
            >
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
          <div className="flex items-center gap-gutter-md min-w-0">
            <img src={IMAGES.avatar} alt="Metro Comic Vault" className="w-11 h-11 rounded-full object-cover border border-outline-variant shrink-0" />
            <div className="flex flex-col gap-0.5 min-w-0">
              <span className="font-title text-title-sm text-on-surface truncate">Metro Comic Vault</span>
              <span className="font-body text-body-sm text-on-surface-variant truncate">Verified Seller • 100% Positive</span>
            </div>
          </div>
          <Link to="/marketplace" className="font-label text-label-md px-gutter-md py-gutter-xs rounded-full bg-surface-container text-on-surface hover:bg-outline-variant whitespace-nowrap shrink-0">
            View Shop
          </Link>
        </section>
      </PageMain>

      {/* Contact Seller Modal */}
      {contactOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-seller-title"
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 backdrop-blur-xs p-0 sm:p-4"
        >
          <div className="no-scrollbar w-full max-w-md bg-surface-card border border-outline-variant rounded-t-2xl sm:rounded-2xl p-4 sm:p-5 shadow-xl max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-3">
              <h2 id="contact-seller-title" className="font-headline text-lg text-on-surface">
                Contact Seller
              </h2>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setContactOpen(false)}
                className="p-1.5 rounded-full hover:bg-surface-container text-on-surface-variant hover:text-on-surface transition-colors"
              >
                <Icon name="close" className="text-xl" />
              </button>
            </div>

            <div className="flex items-center gap-3 p-3 rounded-xl bg-surface border border-outline-variant mb-4">
              <img src={IMAGES.avatar} alt="Metro Comic Vault" className="w-10 h-10 rounded-full object-cover border border-outline-variant shrink-0" />
              <div className="min-w-0">
                <div className="font-title text-sm text-on-surface truncate">Metro Comic Vault</div>
                <div className="font-body text-xs text-on-surface-variant">Verified Seller • Typically replies in 2h</div>
              </div>
            </div>

            {contactSent ? (
              <div className="flex flex-col items-center text-center gap-3 py-2">
                <div className="w-12 h-12 rounded-full bg-success-container text-on-success-container flex items-center justify-center">
                  <Icon name="check" className="text-2xl" />
                </div>
                <p className="font-body text-sm text-on-surface">
                  Your message about <strong>{comic.title} {comic.issue}</strong> has been sent to Metro Comic Vault.
                </p>
                <button
                  type="button"
                  onClick={() => setContactOpen(false)}
                  className="w-full py-2.5 rounded-full bg-primary text-on-primary font-label text-sm hover:bg-secondary transition-colors"
                >
                  Done
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!contactMessage.trim()) return;
                  setContactSent(true);
                  setContactMessage('');
                }}
                className="flex flex-col gap-3"
              >
                <div className="flex flex-wrap gap-1.5">
                  {[
                    'Is the slab scratch-free?',
                    'Can you share more photos?',
                    'Open to offers?',
                  ].map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => setContactMessage(prompt)}
                      className="px-2.5 py-1 rounded-full bg-surface-container text-on-surface font-label text-xs hover:bg-outline-variant transition-colors"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
                <textarea
                  rows={3}
                  required
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                  placeholder={`Ask Metro Comic Vault about ${comic.title} ${comic.issue}...`}
                  className="w-full px-3 py-2 rounded-lg bg-surface border border-outline-variant text-on-surface font-body text-sm focus:outline-none focus:border-on-surface resize-none"
                />
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-full bg-primary text-on-primary font-label text-sm hover:bg-secondary transition-colors"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Buy Now Checkout Modal */}
      {checkoutOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Checkout"
          className="fixed inset-0 z-50 bg-black/50 flex items-end sm:items-center justify-center p-gutter-md"
          onClick={handleCloseCheckout}
        >
          <div
            className="w-full max-w-md bg-surface-card border border-outline-variant rounded-xl p-gutter-lg flex flex-col gap-gutter-md"
            onClick={(e) => e.stopPropagation()}
          >
            {!orderConfirmed ? (
              <>
                {/* Modal Header */}
                <div className="flex items-center justify-between">
                  <h2 className="font-headline text-title-md text-on-surface">Select Payment Type</h2>
                  <button
                    type="button"
                    aria-label="Close checkout"
                    onClick={handleCloseCheckout}
                    className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-on-surface"
                  >
                    <Icon name="close" className="text-body-md" />
                  </button>
                </div>

                {/* Order Summary */}
                <div className="bg-surface-container rounded-lg p-gutter-md flex items-center justify-between">
                  <div className="flex flex-col gap-0.5 min-w-0">
                    <span className="font-title text-title-sm text-on-surface truncate">
                      {comic.title} {comic.issue}
                    </span>
                    <span className="font-body text-body-sm text-on-surface-variant">
                      Includes $14.50 insured shipping
                    </span>
                  </div>
                  <span className="font-headline text-title-md text-on-surface tabular-nums shrink-0">
                    {formatPrice(totalAmount)}
                  </span>
                </div>

                {/* Payment Options */}
                <div className="flex flex-col gap-gutter-sm">
                  {PAYMENT_METHODS.map((method) => {
                    const isSelected = paymentType === method.id;
                    return (
                      <button
                        key={method.id}
                        type="button"
                        onClick={() => setPaymentType(method.id)}
                        className={`w-full p-gutter-md rounded-lg border text-left flex items-center justify-between transition-colors duration-state-change ${isSelected
                            ? 'border-2 border-primary bg-surface-container'
                            : 'border-outline-variant bg-surface-card hover:bg-surface-container'
                          }`}
                      >
                        <div className="flex items-center gap-gutter-md">
                          <Icon name={method.icon} className="text-title-md text-on-surface" />
                          <div className="flex flex-col">
                            <span className="font-title text-title-sm text-on-surface">{method.label}</span>
                            <span className="font-body text-body-sm text-on-surface-variant">{method.desc}</span>
                          </div>
                        </div>
                        <span
                          className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${isSelected ? 'border-primary bg-primary' : 'border-outline-variant'
                            }`}
                        >
                          {isSelected && <span className="w-2 h-2 rounded-full bg-on-primary" />}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Confirm Order Button (appears after selecting payment type) */}
                {paymentType && (
                  <button
                    type="button"
                    onClick={handleConfirmOrder}
                    className="w-full py-gutter-md px-gutter-xl rounded-md bg-primary text-on-primary font-label text-label-lg hover:bg-secondary transition-colors duration-state-change"
                  >
                    Confirm Order — {formatPrice(totalAmount)}
                  </button>
                )}
              </>
            ) : (
              /* Order Confirmed View */
              <div className="flex flex-col items-center text-center gap-gutter-md py-gutter-sm">
                <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center text-on-primary">
                  <Icon name="check_circle" className="text-headline-md" />
                </div>
                <div className="flex flex-col gap-1">
                  <h2 className="font-headline text-title-lg text-on-surface">Order Confirmed!</h2>
                  <p className="font-body text-body-md text-on-surface-variant">
                    Your order is successfully placed.
                  </p>
                </div>

                <div className="w-full bg-surface-container rounded-lg p-gutter-md flex flex-col gap-gutter-xs text-left">
                  <div className="flex justify-between font-body text-body-sm">
                    <span className="text-on-surface-variant">Order ID</span>
                    <span className="font-title text-on-surface tabular-nums">{orderId}</span>
                  </div>
                  <div className="flex justify-between font-body text-body-sm">
                    <span className="text-on-surface-variant">Item</span>
                    <span className="font-title text-on-surface truncate max-w-[180px]">
                      {comic.title} {comic.issue}
                    </span>
                  </div>
                  <div className="flex justify-between font-body text-body-sm">
                    <span className="text-on-surface-variant">Payment Method</span>
                    <span className="font-title text-on-surface">{selectedMethodLabel}</span>
                  </div>
                  <div className="flex justify-between font-body text-body-sm pt-gutter-xs border-t border-outline-variant">
                    <span className="text-on-surface-variant">Total Paid</span>
                    <span className="font-title text-on-surface tabular-nums">{formatPrice(totalAmount)}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCloseCheckout}
                  className="w-full py-gutter-md px-gutter-xl rounded-md bg-primary text-on-primary font-label text-label-lg hover:bg-secondary transition-colors duration-state-change"
                >
                  Done
                </button>
              </div>
            )}
          </div>
        </div>
      )}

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