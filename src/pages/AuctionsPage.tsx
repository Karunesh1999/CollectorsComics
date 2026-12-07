import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Header from '../components/layout/Header';
import PageMain from '../components/layout/PageMain';
import IconButton from '../components/ui/IconButton';
import Icon from '../components/ui/Icon';
import Badge from '../components/ui/Badge';
import Tabs from '../components/ui/Tabs';
import LotCard from '../components/comic/LotCard';
import { FEATURED_AUCTIONS, WEEKLY_LOTS } from '../data/auctions';

type Mode = 'featured' | 'weekly';

export default function AuctionsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialMode: Mode = searchParams.get('tab') === 'weekly' ? 'weekly' : 'featured';
  const [mode, setMode] = useState<Mode>(initialMode);

  useEffect(() => {
    setMode(searchParams.get('tab') === 'weekly' ? 'weekly' : 'featured');
  }, [searchParams]);

  const handleModeChange = (nextMode: Mode) => {
    setMode(nextMode);
    setSearchParams(nextMode === 'weekly' ? { tab: 'weekly' } : {}, { replace: true });
  };

  return (
    <>
      <Header>
        <h1 className="font-headline text-headline-md text-on-surface">Auctions</h1>
        <div className="flex items-center gap-gutter-sm">
          <IconButton icon="notifications" label="Auction notifications" to="/notifications" dot />
        </div>
      </Header>

      <PageMain>
        <Tabs
          size="lg"
          value={mode}
          onChange={handleModeChange}
          tabs={[
            { value: 'featured', label: 'Featured Auctions' },
            { value: 'weekly', label: 'Weekly Auctions' },
          ]}
        />

        {mode === 'featured' ? (
          <section aria-label="Featured Auctions" className="flex flex-col gap-gutter-lg">
            {FEATURED_AUCTIONS.map((a) => (
              <article key={a.id} className="bg-surface-card border border-outline-variant rounded-xl p-gutter-md flex flex-col gap-gutter-md">
                <div className="flex items-start gap-gutter-md">
                  <img src={a.image} alt={a.title} className="w-24 aspect-[2/3] object-cover rounded border border-outline-variant shrink-0" />
                  <div className="flex-1 flex flex-col gap-gutter-xs">
                    <div className="flex items-center justify-between gap-gutter-xs">
                      <Badge tone={a.statusTone}>{a.status}</Badge>
                      <span className="font-body text-body-sm text-on-surface-variant tabular-nums">{a.lots} lots</span>
                    </div>
                    <h2 className="font-headline text-title-md text-on-surface">{a.title}</h2>
                    <p className="font-body text-body-sm text-on-surface-variant">{a.description}</p>
                    <div className="flex items-center gap-gutter-xs pt-gutter-xs text-on-surface">
                      <Icon name="schedule" className="text-body-md text-on-surface-variant" />
                      <span className="font-label text-label-md tabular-nums">Closes in {a.closesIn}</span>
                    </div>
                  </div>
                </div>
                <Link
                  to={`/auctions/${a.id}`}
                  className="w-full inline-flex items-center justify-center py-gutter-md px-gutter-lg rounded-md bg-primary text-on-primary font-label text-label-lg hover:bg-secondary transition-colors duration-state-change"
                >
                  View Auction
                </Link>
              </article>
            ))}
          </section>
        ) : (
          <section aria-label="Weekly Auctions" className="flex flex-col gap-gutter-md">
            <article className="bg-surface-card border border-outline-variant rounded-xl p-gutter-md flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between">
                <Badge tone="primary">Weekly Event #42</Badge>
                <span className="font-body text-body-sm text-on-surface-variant tabular-nums">Closes Sun 8:00 PM EST</span>
              </div>
              <h2 className="font-headline text-title-md text-on-surface">Sunday Night Raw &amp; Graded Weekly</h2>
              <p className="font-body text-body-sm text-on-surface-variant">310+ no-reserve and low-start collector lots.</p>
            </article>
            <div className="grid grid-cols-2 gap-gutter-md items-stretch">
              {WEEKLY_LOTS.map((lot) => (
                <LotCard key={lot.id} lot={lot} className="h-full" />
              ))}
            </div>
          </section>
        )}
      </PageMain>
    </>
  );
}
