import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/layout/Header';
import PageMain from '../components/layout/PageMain';
import Icon from '../components/ui/Icon';
import Badge from '../components/ui/Badge';
import Select from '../components/ui/Select';
import { getImage } from '../data/images';

const CONSIGNMENT_TIERS = [
  {
    tier: 'Standard',
    fee: '15%',
    payout: '85%',
    features: ['Listing on marketplace', 'Standard support', 'Basic analytics'],
    recommended: false,
  },
  {
    tier: 'Premium',
    fee: '20%',
    payout: '80%',
    features: ['Featured placement', 'Priority support', 'Advanced analytics', 'Professional photos'],
    recommended: true,
  },
  {
    tier: 'Concierge',
    fee: '25%',
    payout: '75%',
    features: ['Homepage featured', 'Dedicated account manager', 'Fullservice handling', 'Whiteglove shipping'],
    recommended: false,
  },
];

const PROCESS_STEPS = [
  { step: 1, title: 'Submit Comics', description: 'Upload photos and details of your comics' },
  { step: 2, title: 'Get Valuation', description: 'Our experts review and provide fair market value' },
  { step: 3, title: 'Ship to Us', description: 'Use our insured shipping labels to send your items' },
  { step: 4, title: 'Get Paid', description: 'Receive payment once your items are verified and sold' },
];

interface ConsignmentItem {
  id: string;
  title: string;
  grade: string;
  status: 'under_review' | 'listed' | 'sold';
  submittedDate: string;
  image: string;
  listedPrice?: number;
  soldPrice?: number;
}

const MOCK_CONSIGNMENTS: ConsignmentItem[] = [
  { id: 'c1', title: 'Amazing Spider-Man #300', grade: 'CGC 9.8', status: 'under_review', submittedDate: '2 days ago', image: getImage('marketplace', 49) },
  { id: 'c2', title: 'X-Men #1', grade: 'CGC 9.6', status: 'listed', listedPrice: 2500, submittedDate: '1 week ago', image: getImage('featured_auction', 30) },
  { id: 'c3', title: 'Batman #1', grade: 'CGC 9.4', status: 'sold', soldPrice: 1800, submittedDate: '2 weeks ago', image: getImage('marketplace', 1) },
];

export default function ConsignmentsPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'how-it-works' | 'my-consignments'>('how-it-works');
  const [consignments, setConsignments] = useState<ConsignmentItem[]>(MOCK_CONSIGNMENTS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [comicTitle, setComicTitle] = useState('');
  const [grade, setGrade] = useState('CGC 9.8');
  const [tier, setTier] = useState('Premium');

  const handleSubmitConsignment = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = comicTitle.trim();
    if (!trimmed) return;

    const newConsignment: ConsignmentItem = {
      id: `c-${Date.now()}`,
      title: trimmed,
      grade,
      status: 'under_review',
      submittedDate: 'Just now',
      image: getImage('marketplace', (consignments.length % 5) + 1),
    };

    setConsignments((prev) => [newConsignment, ...prev]);
    setComicTitle('');
    setGrade('CGC 9.8');
    setTier('Premium');
    setIsModalOpen(false);
    setActiveTab('my-consignments');
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'under_review':
        return <Badge tone="warning">Under Review</Badge>;
      case 'listed':
        return <Badge tone="primary">Listed</Badge>;
      case 'sold':
        return <Badge tone="success">Sold</Badge>;
      default:
        return null;
    }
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
          <h1 className="font-headline text-headline-md text-on-surface">Consignments</h1>
        </div>
      </Header>

      <PageMain>
        {/* Tab Switcher */}
        <div className="flex gap-gutter-sm mb-gutter-md">
          <button
            type="button"
            onClick={() => setActiveTab('how-it-works')}
            className={`flex-1 py-gutter-sm px-gutter-md rounded-md font-label text-label-md transition-colors ${
              activeTab === 'how-it-works'
                ? 'bg-primary text-on-primary'
                : 'bg-surface-card border border-outline-variant text-on-surface'
            }`}
          >
            How It Works
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('my-consignments')}
            className={`flex-1 py-gutter-sm px-gutter-md rounded-md font-label text-label-md transition-colors ${
              activeTab === 'my-consignments'
                ? 'bg-primary text-on-primary'
                : 'bg-surface-card border border-outline-variant text-on-surface'
            }`}
          >
            My Consignments
          </button>
        </div>

        {activeTab === 'how-it-works' ? (
          <>
            {/* Hero Section */}
            <section className="bg-surface-card border border-outline-variant rounded-xl p-gutter-lg text-center flex flex-col gap-gutter-md mb-gutter-md">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                <Icon name="handshake" className="text-primary text-headline-lg" />
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-headline text-title-lg text-on-surface">Turn Your Collection Into Cash</h2>
                <p className="font-body text-body-md text-on-surface-variant">
                  Consign your graded comics to our marketplace and reach thousands of collectors worldwide.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="w-full py-gutter-md rounded-md bg-primary text-on-primary font-label text-label-lg hover:bg-secondary"
              >
                Start Consignment
              </button>
            </section>

            {/* Process Steps */}
            <section aria-label="Consignment process" className="flex flex-col gap-gutter-md mb-gutter-md">
              <h2 className="font-headline text-title-md text-on-surface">How It Works</h2>
              <div className="relative">
                <div className="absolute left-4 top-8 bottom-8 w-0.5 bg-outline-variant" />
                <div className="flex flex-col gap-gutter-md">
                  {PROCESS_STEPS.map((process) => (
                    <div key={process.step} className="flex items-start gap-gutter-md relative z-10">
                      <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center shrink-0">
                        <span className="font-label text-label-md text-on-primary">{process.step}</span>
                      </div>
                      <div className="bg-surface-card border border-outline-variant rounded-lg p-gutter-md flex-1">
                        <h3 className="font-title text-title-sm text-on-surface">{process.title}</h3>
                        <p className="font-body text-body-sm text-on-surface-variant pt-1">{process.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Pricing Tiers */}
            <section aria-label="Consignment pricing" className="flex flex-col gap-gutter-md">
              <h2 className="font-headline text-title-md text-on-surface">Pricing Tiers</h2>
              <div className="flex flex-col gap-gutter-sm">
                {CONSIGNMENT_TIERS.map((tier) => (
                  <div
                    key={tier.tier}
                    className={`relative bg-surface-card border rounded-xl p-gutter-md flex flex-col gap-gutter-sm ${
                      tier.recommended ? 'border-primary' : 'border-outline-variant'
                    }`}
                  >
                    {tier.recommended && (
                      <Badge tone="primary" className="absolute -top-2.5 right-4">Recommended</Badge>
                    )}
                    <div className="flex items-center justify-between">
                      <h3 className="font-headline text-title-md text-on-surface">{tier.tier}</h3>
                      <div className="text-right">
                        <span className="font-headline text-title-lg text-primary">{tier.payout}</span>
                        <span className="font-body text-body-xs text-on-surface-variant block">to you</span>
                      </div>
                    </div>
                    <div className="font-body text-body-sm text-on-surface-variant">
                      <span className="font-label text-label-sm text-on-surface">Fee: </span>
                      {tier.fee}
                    </div>
                    <ul className="flex flex-col gap-1 pt-1">
                      {tier.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-gutter-xs text-on-surface-variant">
                          <Icon name="check" className="text-primary text-body-sm" />
                          <span className="font-body text-body-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          </>
        ) : (
          /* My Consignments Tab */
          <section aria-label="My consignment items" className="flex flex-col gap-gutter-sm">
            {consignments.length === 0 ? (
              <div className="bg-surface-card border border-outline-variant rounded-xl p-gutter-lg text-center flex flex-col items-center gap-gutter-sm">
                <Icon name="inventory_2" className="text-3xl text-on-surface-variant" />
                <p className="font-body text-body-md text-on-surface-variant">No consignments yet.</p>
                <button
                  type="button"
                  className="mt-2 px-gutter-lg py-gutter-sm rounded-md bg-primary text-on-primary font-label text-label-md hover:bg-secondary"
                >
                  Start Your First Consignment
                </button>
              </div>
            ) : (
              consignments.map((item) => (
                <article
                  key={item.id}
                  className="bg-surface-card border border-outline-variant rounded-md p-3 sm:p-4 flex items-stretch gap-3 sm:gap-4 hover:border-outline transition-colors duration-state-change"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-20 sm:w-24 aspect-[3/4] object-cover rounded-sm border border-outline-variant shrink-0 self-center bg-surface-container"
                  />
                  <div className="flex-1 min-w-0 flex flex-col justify-between gap-1.5">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        {getStatusBadge(item.status)}
                      </div>
                      <h2 className="font-headline text-sm sm:text-base text-on-surface truncate mt-1">
                        {item.title}
                      </h2>
                      <div className="flex items-baseline justify-between gap-2 mt-0.5">
                        <span className="font-body text-xs sm:text-sm text-on-surface-variant truncate">{item.grade}</span>
                        {'soldPrice' in item && item.soldPrice && (
                          <span className="font-headline text-base sm:text-lg text-primary tabular-nums shrink-0">
                            ${item.soldPrice.toLocaleString()}
                          </span>
                        )}
                        {'listedPrice' in item && item.listedPrice && (
                          <span className="font-headline text-base sm:text-lg text-on-surface tabular-nums shrink-0">
                            ${item.listedPrice.toLocaleString()}
                          </span>
                        )}
                      </div>
                    </div>
                    <span className="font-body text-[11px] sm:text-xs text-on-surface-variant pt-2 border-t border-outline-variant/60">
                      Submitted {item.submittedDate}
                    </span>
                  </div>
                </article>
              ))
            )}
          </section>
        )}
      </PageMain>

      {isModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="consign-modal-title"
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 backdrop-blur-xs p-0 sm:p-4"
        >
          <div className="no-scrollbar w-full max-w-md bg-surface-card border border-outline-variant rounded-t-2xl sm:rounded-2xl p-4 sm:p-5 shadow-xl max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h2 id="consign-modal-title" className="font-headline text-lg text-on-surface">
                Start Consignment
              </h2>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 rounded-full hover:bg-surface-container text-on-surface-variant hover:text-on-surface transition-colors"
              >
                <Icon name="close" className="text-xl" />
              </button>
            </div>

            <form onSubmit={handleSubmitConsignment} className="flex flex-col gap-3">
              <div>
                <label htmlFor="consign-title" className="block font-label text-xs text-on-surface-variant mb-1">
                  Comic Title & Issue *
                </label>
                <input
                  id="consign-title"
                  type="text"
                  required
                  value={comicTitle}
                  onChange={(e) => setComicTitle(e.target.value)}
                  placeholder="e.g. Amazing Spider-Man #300"
                  className="w-full px-3 py-2 rounded-lg bg-surface border border-outline-variant text-on-surface font-body text-sm focus:outline-none focus:border-on-surface"
                />
              </div>

              <div>
                <label htmlFor="consign-grade" className="block font-label text-xs text-on-surface-variant mb-1">
                  Grade / Service
                </label>
                <Select
                  id="consign-grade"
                  value={grade}
                  onChange={setGrade}
                  options={[
                    { value: 'CGC 9.8', label: 'CGC 9.8' },
                    { value: 'CGC 9.6', label: 'CGC 9.6' },
                    { value: 'CGC 9.4', label: 'CGC 9.4' },
                    { value: 'CBCS 9.0', label: 'CBCS 9.0' },
                    { value: 'Needs CGC Grading & Pressing', label: 'Needs CGC Grading & Pressing' },
                  ]}
                />
              </div>

              <div>
                <label htmlFor="consign-tier" className="block font-label text-xs text-on-surface-variant mb-1">
                  Consignment Tier
                </label>
                <Select
                  id="consign-tier"
                  value={tier}
                  onChange={setTier}
                  options={[
                    { value: 'Standard', label: 'Standard (15% fee)' },
                    { value: 'Premium', label: 'Premium (20% fee)' },
                    { value: 'Concierge', label: 'Concierge (25% fee)' },
                  ]}
                />
              </div>

              <button
                type="submit"
                className="w-full mt-2 py-2.5 rounded-full bg-primary text-on-primary font-label text-sm hover:bg-secondary transition-colors"
              >
                Submit Consignment
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}