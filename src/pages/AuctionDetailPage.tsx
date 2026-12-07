import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from '../components/layout/Header';
import PageMain from '../components/layout/PageMain';
import IconButton from '../components/ui/IconButton';
import Icon from '../components/ui/Icon';
import Badge from '../components/ui/Badge';
import { FEATURED_AUCTIONS, WEEKLY_LOTS } from '../data/auctions';
import type { BidEntry } from '../types';

export default function AuctionDetailPage() {
    const { auctionId } = useParams<{ auctionId: string }>();
    const navigate = useNavigate();

    const featuredMatch = FEATURED_AUCTIONS.find((a) => String(a.id) === String(auctionId));
    const weeklyLotMatch = WEEKLY_LOTS.find((l) => String(l.id) === String(auctionId));

    const auction = featuredMatch ?? (weeklyLotMatch
        ? {
            id: weeklyLotMatch.id,
            title: weeklyLotMatch.title,
            description: `${weeklyLotMatch.grade} • Sunday Night Raw & Graded Weekly Lot`,
            image: weeklyLotMatch.image,
            status: 'Weekly Live',
            statusTone: 'primary' as const,
            lots: 1,
            closesIn: weeklyLotMatch.timeLeft,
            currentBid: weeklyLotMatch.currentBid,
            minIncrement: 25,
            views: 140 + weeklyLotMatch.bids * 9,
            bidsCount: weeklyLotMatch.bids,
            bidHistory: [
                { id: 'w-1', bidder: 'collector_ny', amount: weeklyLotMatch.currentBid, time: '12m ago' },
                { id: 'w-2', bidder: 'slab_hunter', amount: Math.max(25, weeklyLotMatch.currentBid - 25), time: '45m ago' },
            ],
        }
        : undefined);

    const [currentBid, setCurrentBid] = useState<number>(auction?.currentBid ?? 100);
    const minIncrement = auction?.minIncrement ?? 25;
    const minBidAmount = currentBid + minIncrement;

    const [views, setViews] = useState<number>(auction?.views ?? 120);
    const [bidsCount, setBidsCount] = useState<number>(auction?.bidsCount ?? 12);
    const [bidHistory, setBidHistory] = useState<BidEntry[]>(auction?.bidHistory ?? []);

    const [bidInput, setBidInput] = useState<string>(String(minBidAmount));
    const [error, setError] = useState<string>('');
    const [successMsg, setSuccessMsg] = useState<string>('');

    // Page open hone par view count +1 karein
    useEffect(() => {
        setViews((prev) => prev + 1);
    }, [auctionId]);

    // Jab bhi currentBid update ho, input ko next minimum bid par set karein
    useEffect(() => {
        setBidInput(String(currentBid + minIncrement));
    }, [currentBid, minIncrement]);

    if (!auction) {
        return (
            <>
                <Header>
                    <IconButton icon="arrow_back" label="Back" to="/auctions" />
                    <h1 className="font-headline text-headline-md text-on-surface">Auction Not Found</h1>
                </Header>
                <PageMain>
                    <p className="font-body text-body-md text-on-surface-variant">
                        Ye auction available nahi hai.
                    </p>
                </PageMain>
            </>
        );
    }

    const handlePlaceBid = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setSuccessMsg('');

        const parsedBid = Number(bidInput);

        if (isNaN(parsedBid) || parsedBid < minBidAmount) {
            setError(`Minimum bid amount $${minBidAmount.toLocaleString()} hona chahiye.`);
            return;
        }

        const newBid: BidEntry = {
            id: `bid-${Date.now()}`,
            bidder: 'You',
            amount: parsedBid,
            time: 'Just now',
            isUser: true,
        };

        setCurrentBid(parsedBid);
        setBidsCount((prev) => prev + 1);
        setBidHistory((prev) => [newBid, ...prev]);
        setSuccessMsg(`Your bid of $${parsedBid.toLocaleString()} has been placed successfully!`);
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
                    <h1 className="font-headline text-title-lg text-on-surface truncate">
                        Auction Details
                    </h1>
                </div>
                <IconButton icon="bookmark_border" label="Watch auction" to="/watchlist" />
            </Header>

            <PageMain>
                <div className="flex flex-col gap-gutter-lg pb-8">
                    {/* Comic Hero Card */}
                    <article className="bg-surface-card border border-outline-variant rounded-xl p-gutter-md flex flex-col gap-gutter-md">
                        <div className="flex items-start gap-gutter-md">
                            <img
                                src={auction.image}
                                alt={auction.title}
                                className="w-28 aspect-[2/3] object-cover rounded border border-outline-variant shrink-0"
                            />
                            <div className="flex-1 flex flex-col gap-gutter-xs">
                                <div className="flex items-center justify-between gap-gutter-xs">
                                    <Badge tone={auction.statusTone}>{auction.status}</Badge>
                                    <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
                                        {auction.lots} lots
                                    </span>
                                </div>
                                <h2 className="font-headline text-title-md text-on-surface">
                                    {auction.title}
                                </h2>
                                <p className="font-body text-body-sm text-on-surface-variant">
                                    {auction.description}
                                </p>
                                <div className="flex items-center gap-gutter-xs pt-gutter-xs text-on-surface">
                                    <Icon name="schedule" className="text-body-md text-on-surface-variant" />
                                    <span className="font-label text-label-md tabular-nums">
                                        Closes in {auction.closesIn}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Live Stats: Current Bid, Total Bids, Views */}
                        <div className="grid grid-cols-3 gap-2 pt-gutter-sm border-t border-outline-variant">
                            <div className="flex flex-col items-center justify-center gap-0.5 px-2 py-2.5 rounded-xl bg-primary/10 border border-primary/30 text-center">
                                <div className="flex items-center gap-1 text-on-surface-variant">
                                    <Icon name="payments" className="text-body-sm shrink-0" />
                                    <span className="font-label text-[11px] sm:text-body-xs whitespace-nowrap">Current Bid</span>
                                </div>
                                <span className="font-headline text-title-md text-on-surface font-semibold tabular-nums">
                                    ${currentBid.toLocaleString()}
                                </span>
                            </div>

                            <div className="flex flex-col items-center justify-center gap-0.5 px-2 py-2.5 rounded-xl bg-surface border border-outline-variant/60 text-center">
                                <div className="flex items-center gap-1 text-on-surface-variant">
                                    <Icon name="gavel" className="text-body-sm shrink-0" />
                                    <span className="font-label text-[11px] sm:text-body-xs whitespace-nowrap">Bids</span>
                                </div>
                                <span className="font-headline text-title-md text-on-surface font-semibold tabular-nums">
                                    {bidsCount}
                                </span>
                            </div>

                            <div className="flex flex-col items-center justify-center gap-0.5 px-2 py-2.5 rounded-xl bg-surface border border-outline-variant/60 text-center">
                                <div className="flex items-center gap-1 text-on-surface-variant">
                                    <Icon name="visibility" className="text-body-sm shrink-0" />
                                    <span className="font-label text-[11px] sm:text-body-xs whitespace-nowrap">Views</span>
                                </div>
                                <span className="font-headline text-title-md text-on-surface font-semibold tabular-nums">
                                    {views}
                                </span>
                            </div>
                        </div>
                    </article>

                    {/* Place Bid Section */}
                    <section className="bg-surface-card border border-outline-variant rounded-xl p-gutter-md flex flex-col gap-gutter-md">
                        <div className="flex items-center justify-between">
                            <h3 className="font-headline text-title-md text-on-surface">Place Your Bid</h3>
                            <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
                                Min bid: <strong>${minBidAmount.toLocaleString()}</strong>
                            </span>
                        </div>

                        {/* Quick Bid Buttons */}
                        <div className="grid grid-cols-3 gap-gutter-sm">
                            {[minIncrement, minIncrement * 2, minIncrement * 4].map((inc) => {
                                const quickAmount = currentBid + inc;
                                return (
                                    <button
                                        key={inc}
                                        type="button"
                                        onClick={() => {
                                            setBidInput(String(quickAmount));
                                            setError('');
                                        }}
                                        className="py-2 px-3 rounded-md border border-outline-variant font-label text-label-md text-on-surface hover:bg-primary/10 transition-colors tabular-nums"
                                    >
                                        ${quickAmount.toLocaleString()}
                                    </button>
                                );
                            })}
                        </div>

                        <form onSubmit={handlePlaceBid} className="flex flex-col gap-gutter-sm">
                            <div className="relative flex items-center">
                                <span className="absolute left-3 font-headline text-title-sm text-on-surface-variant">
                                    $
                                </span>
                                <input
                                    type="number"
                                    min={minBidAmount}
                                    step="1"
                                    value={bidInput}
                                    onChange={(e) => setBidInput(e.target.value)}
                                    placeholder={`Enter $${minBidAmount} or more`}
                                    className="w-full pl-8 pr-4 py-3 rounded-md border border-outline-variant bg-surface text-on-surface font-body text-body-md tabular-nums focus:outline-none focus:border-primary"
                                />
                            </div>

                            {error && (
                                <p className="font-body text-body-sm text-red-600">{error}</p>
                            )}
                            {successMsg && (
                                <p className="font-body text-body-sm text-green-700 font-medium">{successMsg}</p>
                            )}

                            <button
                                type="submit"
                                className="w-full inline-flex items-center justify-center py-gutter-md px-gutter-lg rounded-md bg-primary text-on-primary font-label text-label-lg hover:bg-secondary transition-colors duration-state-change"
                            >
                                Place Bid (${Number(bidInput || 0).toLocaleString()})
                            </button>
                        </form>
                    </section>

                    {/* Bid History */}
                    <section className="bg-surface-card border border-outline-variant rounded-xl p-gutter-md flex flex-col gap-gutter-sm">
                        <h3 className="font-headline text-title-md text-on-surface">
                            Recent Bids ({bidsCount})
                        </h3>
                        {bidHistory.length === 0 ? (
                            <p className="font-body text-body-sm text-on-surface-variant">
                                No bids yet. Be the first to place a bid!
                            </p>
                        ) : (
                            <ul className="divide-y divide-outline-variant">
                                {bidHistory.map((item) => (
                                    <li key={item.id} className="py-2.5 flex items-center justify-between">
                                        <div className="flex flex-col">
                                            <span className="font-label text-label-md text-on-surface">
                                                {item.bidder} {item.isUser && <Badge tone="primary">Leading</Badge>}
                                            </span>
                                            <span className="font-body text-body-xs text-on-surface-variant">
                                                {item.time}
                                            </span>
                                        </div>
                                        <span className="font-headline text-title-sm text-on-surface tabular-nums">
                                            ${item.amount.toLocaleString()}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </section>
                </div>
            </PageMain>
        </>
    );
}