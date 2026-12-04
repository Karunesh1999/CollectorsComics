import { useMemo, useState } from 'react';
import Header from '../components/layout/Header';
import PageMain from '../components/layout/PageMain';
import IconButton from '../components/ui/IconButton';
import Icon from '../components/ui/Icon';
import Chip from '../components/ui/Chip';
import Tabs from '../components/ui/Tabs';
import ComicGridCard from '../components/comic/ComicGridCard';
import { COMICS } from '../data/comics';
import type { Collection, Era } from '../types';
import { ERA_LABELS } from '../utils/format';

type Category = 'all' | Era | 'graded' | 'raw';
type Sort = 'featured' | 'price-asc' | 'price-desc';

const CATEGORIES: { value: Category; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'golden', label: 'Golden Age' },
  { value: 'silver', label: 'Silver Age' },
  { value: 'bronze', label: 'Bronze Age' },
  { value: 'copper', label: 'Copper Age' },
  { value: 'modern', label: 'Modern Age' },
  { value: 'graded', label: 'Graded' },
  { value: 'raw', label: 'Raw' },
];

const TABS: { value: Collection; label: string }[] = [
  { value: 'featured', label: 'Featured' },
  { value: 'recent', label: 'Recently Added' },
  { value: 'popular', label: 'Popular' },
];

const SORTS: { value: Sort; label: string }[] = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
];

export default function MarketplacePage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<Category>('all');
  const [tab, setTab] = useState<Collection>('featured');
  const [sort, setSort] = useState<Sort>('featured');

  const listings = useMemo(() => {
    const q = query.trim().toLowerCase();
    const result = COMICS.filter((c) => {
      if (!c.collections.includes(tab)) return false;
      if (category === 'graded' && !c.graded) return false;
      if (category === 'raw' && c.graded) return false;
      if (category !== 'all' && category !== 'graded' && category !== 'raw' && c.era !== category) return false;
      if (!q) return true;
      return [c.title, c.issue, c.publisher, c.grade, ERA_LABELS[c.era]].join(' ').toLowerCase().includes(q);
    });
    if (sort === 'price-asc') result.sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') result.sort((a, b) => b.price - a.price);
    return result;
  }, [query, category, tab, sort]);

  const cycleSort = () => {
    const i = SORTS.findIndex((s) => s.value === sort);
    setSort(SORTS[(i + 1) % SORTS.length].value);
  };

  return (
    <>
      <Header>
        <h1 className="font-headline text-headline-md text-on-surface">Marketplace</h1>
        <div className="flex items-center gap-gutter-sm">
          <IconButton icon="swap_vert" label="Sort listings" onClick={cycleSort} />
          <IconButton
            icon="tune"
            label="Reset filters"
            onClick={() => {
              setCategory('all');
              setQuery('');
              setSort('featured');
            }}
          />
        </div>
      </Header>

      <PageMain gap="gap-gutter-lg">
        <section aria-label="Search marketplace">
          <div className="relative flex items-center">
            <Icon name="search" className="absolute left-gutter-md text-on-surface-variant text-title-md pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search title, publisher, issue, grade..."
              aria-label="Search by comic title, publisher, issue number, character, or grade"
              className="w-full pl-10 pr-gutter-lg py-gutter-md rounded bg-surface-card border border-outline-variant text-on-surface placeholder:text-on-surface-variant font-body text-body-md focus:outline-none focus:border-on-surface focus:ring-1 focus:ring-on-surface"
            />
          </div>
        </section>

        <section aria-label="Category shortcuts">
          <div className="flex items-center gap-gutter-sm overflow-x-auto pb-gutter-xs -mx-page-margin px-page-margin [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            {CATEGORIES.map((c) => (
              <Chip key={c.value} active={category === c.value} onClick={() => setCategory(c.value)}>
                {c.label}
              </Chip>
            ))}
          </div>
        </section>

        <section aria-label="Marketplace collections" className="flex flex-col gap-gutter-md">
          <Tabs tabs={TABS} value={tab} onChange={setTab} />

          <div className="flex items-center justify-between">
            <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
              Showing {listings.length} verified {listings.length === 1 ? 'listing' : 'listings'}
            </span>
            <span className="font-label text-label-sm text-on-surface-variant">
              Sorted: {SORTS.find((s) => s.value === sort)?.label}
            </span>
          </div>

          {listings.length > 0 ? (
            <div className="grid grid-cols-2 gap-gutter-md items-stretch">
              {listings.map((c) => (
                <ComicGridCard key={c.id} comic={c} />
              ))}
            </div>
          ) : (
            <p className="py-section text-center font-body text-body-md text-on-surface-variant">
              No listings match. Try a different search or category.
            </p>
          )}
        </section>
      </PageMain>
    </>
  );
}
