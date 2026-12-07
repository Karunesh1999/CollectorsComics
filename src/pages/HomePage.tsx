import { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/layout/Header';
import PageMain from '../components/layout/PageMain';
import IconButton from '../components/ui/IconButton';
import Icon from '../components/ui/Icon';
import Badge from '../components/ui/Badge';
import Chip from '../components/ui/Chip';
import SectionHeader from '../components/ui/SectionHeader';
import ComicGridCard from '../components/comic/ComicGridCard';
import ComicListItem from '../components/comic/ComicListItem';
import LotCard from '../components/comic/LotCard';
import { COMICS } from '../data/comics';
import { WEEKLY_LOTS } from '../data/auctions';
import { IMAGES } from '../data/images';
import logoImg from '../assets/images/logo.png';

const CATEGORIES = [
  { value: 'all', label: 'All Comics' },
  { value: 'golden', label: 'Golden Age' },
  { value: 'silver', label: 'Silver Age' },
  { value: 'bronze', label: 'Bronze Age' },
  { value: 'modern', label: 'Modern Age' },
  { value: 'graded', label: 'Graded Comics' },
  { value: 'raw', label: 'Raw Comics' },
];

const primaryBtn =
  'inline-flex items-center justify-center rounded-md bg-primary text-on-primary font-label text-label-lg hover:bg-secondary transition-colors duration-state-change';

export default function HomePage() {
  const [query, setQuery] = useState('');
  const recent = COMICS.filter((c) => c.collections.includes('recent') && c.id !== 'batman-404');
  const popular = COMICS.filter((c) => c.collections.includes('popular')).slice(0, 5); return (
    <>
      <Header>
        <div className="inline-flex items-center gap-gutter-sm bg-primary text-on-primary rounded-full pl-1.5 pr-3.5 py-1 shadow-sm">
          <div className="w-7 h-7 rounded-full bg-surface-card flex items-center justify-center p-1 shrink-0">
            <img src={logoImg} alt="Collectors Comics logo" className="w-full h-full object-contain" />
          </div>
          <span className="font-headline text-title-md tracking-tight">Collectors Comics</span>
        </div>
        <div className="flex items-center gap-gutter-sm">
          <IconButton icon="notifications" label="Notifications" to="/notifications" dot />
        </div>
      </Header>

      <PageMain>
        {/* Search */}
        <section aria-label="Search comics">
          <div className="relative flex items-center">
            <Icon name="search" className="absolute left-gutter-md text-on-surface-variant text-title-md pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search comic books, titles, issues..."
              aria-label="Search comic books, titles, issues, and collectibles"
              className="w-full pl-10 pr-10 py-gutter-md rounded bg-surface-card border border-outline-variant text-on-surface placeholder:text-on-surface-variant font-body text-body-md focus:outline-none focus:border-on-surface focus:ring-1 focus:ring-on-surface [&::-webkit-search-cancel-button]:appearance-none"
            />
            {query && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setQuery('')}
                className="absolute right-gutter-md text-on-surface-variant hover:text-on-surface"
              >
                <Icon name="close" className="text-title-sm" />
              </button>
            )}
          </div>
        </section>

        {/* Hero */}
        <section aria-label="Featured auction banner">
          <article className="rounded-xl bg-surface-card border border-outline-variant p-gutter-lg flex items-center justify-between gap-gutter-md overflow-hidden">
            <div className="flex-1 flex flex-col items-start gap-gutter-sm">
              <Badge tone="primary">Featured Event</Badge>
              <h1 className="font-headline text-headline-md text-on-surface text-balance">Spring Key Issue Showcase</h1>
              <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                CGC-graded Silver &amp; Bronze Age grails closing Sunday.
              </p>
              <Link to="/auctions" className={`mt-gutter-xs gap-gutter-xs px-gutter-lg py-gutter-sm ${primaryBtn}`}>
                Explore Auctions
              </Link>
            </div>
            <div className="w-28 shrink-0 flex items-center justify-end gap-gutter-xs">
              <img src={IMAGES.spider} alt="Symbiote key issue cover" className="w-16 aspect-[2/3] object-cover rounded-sm border border-outline-variant" />
              <img src={IMAGES.xmen} alt="Silver Age team cover" className="w-12 aspect-[2/3] object-cover rounded-sm border border-outline-variant" />
            </div>
          </article>
        </section>

        {/* Categories */}
        {/* Categories */}
        <section aria-label="Comic categories" className="flex flex-col gap-gutter-md">
          <SectionHeader title="Browse by Era & Type" linkLabel="See all" to="/marketplace" />
          <div className="flex items-center gap-gutter-sm overflow-x-auto pb-gutter-xs -mx-page-margin px-page-margin [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            {CATEGORIES.map((cat, i) => (
              <Link
                key={cat.value}
                to={cat.value === 'all' ? '/marketplace' : `/marketplace?category=${cat.value}`}
                className="shrink-0"
              >
                <Chip active={i === 0}>{cat.label}</Chip>
              </Link>
            ))}
          </div>
        </section>

        {/* Featured auction */}
        <section aria-label="Featured auctions" className="flex flex-col gap-gutter-md ">
          <SectionHeader title="Featured Auctions" linkLabel="View All" to="/auctions" />
          <article className="bg-surface-card border border-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-md ">
            <div className="flex items-center gap-gutter-md">
              <img src={IMAGES.xmen} alt="Silver Age Key Auction" className="w-20 aspect-[2/3] object-cover rounded border border-outline-variant shrink-0" />
              <div className="flex-1 flex flex-col gap-gutter-xs">
                <div className="flex items-center justify-between gap-gutter-xs">
                  <Badge tone="warning">Ends in 2d 14h</Badge>
                  <span className="font-body text-body-sm text-on-surface-variant tabular-nums">148 lots</span>
                </div>
                <h3 className="font-title text-title-sm text-on-surface">Premier Silver &amp; Bronze Key Auction</h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  First appearances, high-grade CGC slabs, and pedigree books.
                </p>
              </div>
            </div>
            <Link to="/auctions" className={`w-full py-gutter-sm px-gutter-lg ${primaryBtn}`}>
              Explore Auction
            </Link>
          </article>
        </section>

        {/* Weekly auctions */}
        <section aria-label="Weekly auctions" className="flex flex-col gap-gutter-md">
          <SectionHeader title="Weekly Auctions" linkLabel="View All" to="/auctions?tab=weekly" />
          <div className="flex items-start gap-2.5 overflow-x-auto pb-gutter-xs -mx-page-margin px-page-margin [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            {WEEKLY_LOTS.map((lot) => (
              <LotCard key={lot.id} lot={lot} className="w-32 shrink-0" />
            ))}
          </div>
        </section>

        {/* Recently added */}
        <section aria-label="Recently added comics" className="flex flex-col gap-gutter-md">
          <SectionHeader title="Recently Added" linkLabel="Marketplace" to="/marketplace" />
          <div className="flex flex-col gap-gutter-sm">
            {recent.map((c) => (
              <ComicListItem key={c.id} comic={c} />
            ))}
          </div>
        </section>

        {/* Popular */}
        <section aria-label="Popular collectibles" className="flex flex-col gap-gutter-md">
          <SectionHeader title="Popular Collectibles" linkLabel="Browse all" to="/marketplace" />
          <div className="flex items-stretch gap-2.5 overflow-x-auto pb-gutter-xs -mx-page-margin px-page-margin [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            {popular.map((c) => (
              <ComicGridCard key={c.id} comic={c} className="w-32 shrink-0" />
            ))}
          </div>
        </section>

        {/* Seller promo */}
        <section aria-label="Sell or consign comics">
          <article className="bg-surface-card border border-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-title-md text-on-surface">Have Comics to Sell?</h2>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                List in our marketplace or consign key issues to our Weekly and Featured Auctions.
              </p>
            </div>
            <Link to="/consignments" className={`w-full py-gutter-md px-gutter-lg ${primaryBtn}`}>
              Consign Now
            </Link>
          </article>
        </section>
      </PageMain>
    </>
  );
}
