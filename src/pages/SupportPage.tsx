import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/layout/Header';
import PageMain from '../components/layout/PageMain';
import Icon from '../components/ui/Icon';

const FAQS = [
  {
    question: 'How do I buy comics on Collectors Comics?',
    answer: 'Browse our marketplace, add items to your cart, and checkout. For auctions, place bids and win to complete your purchase.',
  },
  {
    question: 'What grades do you use for comics?',
    answer: 'We use CGC and CBCS grading standards. Grades range from 0.5 (Poor) to 10.0 (Gem Mint). All graded comics come with certification.',
  },
  {
    question: 'How does consignment work?',
    answer: 'Submit your comics, get a valuation, ship to us, and we handle the sale. You receive payment once your items sell.',
  },
  {
    question: 'What is your return policy?',
    answer: 'We offer a 7-day return policy for all purchases. Items must be in original condition with packaging intact.',
  },
  {
    question: 'How do I track my order?',
    answer: 'Go to My Orders in your profile, select an order, and use the Track Order button to see delivery updates.',
  },
];

const TOPICS = [
  { icon: 'shopping_cart', label: 'Orders & Purchases', description: 'Track orders, returns, payments' },
  { icon: 'gavel', label: 'Bidding & Auctions', description: 'How to bid, auction rules, winning' },
  { icon: 'store', label: 'Selling & Listings', description: 'Create listings, pricing, shipping' },
  { icon: 'verified', label: 'Consignments', description: 'Submit comics, valuations, payouts' },
  { icon: 'account_circle', label: 'Account & Security', description: 'Login, password, 2FA' },
  { icon: 'payment', label: 'Billing & Payments', description: 'Payment methods, invoices, refunds' },
];

export default function SupportPage() {
  const navigate = useNavigate();
  const [expandedFaq, setExpandedFaq] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const toggleFaq = (index: string) => {
    setExpandedFaq((prev) => (prev === index ? null : index));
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
          <h1 className="font-headline text-headline-md text-on-surface">Help & Support</h1>
        </div>
      </Header>

      <PageMain>
        {/* Search */}
        <section aria-label="Search support" className="mb-gutter-md">
          <div className="relative">
            <Icon name="search" className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" />
            <input
              type="text"
              placeholder="Search for help..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-gutter-md bg-surface-card border border-outline-variant rounded-xl font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:border-primary"
            />
          </div>
        </section>

        {/* Quick Topics */}
        <section aria-label="Support topics" className="flex flex-col gap-gutter-sm mb-gutter-md">
          <h2 className="font-label text-label-md text-on-surface-variant px-gutter-xs">Browse by Topic</h2>
          <div className="grid grid-cols-2 gap-gutter-sm">
            {TOPICS.map((topic) => (
              <button
                key={topic.label}
                type="button"
                onClick={() => setExpandedFaq(null)}
                className="bg-surface-card border border-outline-variant rounded-xl p-gutter-md text-left flex flex-col gap-gutter-xs hover:border-primary transition-colors"
              >
                <Icon name={topic.icon} className="text-primary text-title-md" />
                <span className="font-title text-title-sm text-on-surface">{topic.label}</span>
                <span className="font-body text-body-xs text-on-surface-variant line-clamp-2">{topic.description}</span>
              </button>
            ))}
          </div>
        </section>

        {/* FAQs */}
        <section aria-label="Frequently asked questions" className="flex flex-col gap-gutter-sm mb-gutter-md">
          <h2 className="font-label text-label-md text-on-surface-variant px-gutter-xs">Frequently Asked Questions</h2>
          <div className="bg-surface-card border border-outline-variant rounded-xl divide-y divide-outline-variant overflow-hidden">
            {FAQS.map((faq, index) => (
              <div key={index}>
                <button
                  type="button"
                  onClick={() => toggleFaq(String(index))}
                  className="w-full px-gutter-md py-gutter-md flex items-center justify-between text-left hover:bg-surface-container transition-colors"
                >
                  <span className="font-title text-title-sm text-on-surface pr-gutter-md">{faq.question}</span>
                  <Icon
                    name={expandedFaq === String(index) ? 'expand_less' : 'expand_more'}
                    className="text-on-surface-variant shrink-0"
                  />
                </button>
                {expandedFaq === String(index) && (
                  <div className="px-gutter-md pb-gutter-md">
                    <p className="font-body text-body-sm text-on-surface-variant">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Contact Options */}
        <section aria-label="Contact support" className="flex flex-col gap-gutter-sm">
          <h2 className="font-label text-label-md text-on-surface-variant px-gutter-xs">Still Need Help?</h2>
          <div className="bg-surface-card border border-outline-variant rounded-xl p-gutter-md flex flex-col gap-gutter-sm">
            <div className="flex items-center gap-gutter-md">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <Icon name="chat" className="text-primary text-title-lg" />
              </div>
              <div className="flex-1">
                <h3 className="font-title text-title-sm text-on-surface">Live Chat</h3>
                <p className="font-body text-body-xs text-on-surface-variant">Available 24/7 for quick help</p>
              </div>
              <Icon name="chevron_right" className="text-on-surface-variant" />
            </div>
            <div className="flex items-center gap-gutter-md">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <Icon name="email" className="text-primary text-title-lg" />
              </div>
              <div className="flex-1">
                <h3 className="font-title text-title-sm text-on-surface">Email Support</h3>
                <p className="font-body text-body-xs text-on-surface-variant">Response within 24 hours</p>
              </div>
              <Icon name="chevron_right" className="text-on-surface-variant" />
            </div>
          </div>
        </section>
      </PageMain>
    </>
  );
}