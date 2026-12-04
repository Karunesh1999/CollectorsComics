import type { AuctionEvent, AuctionLot } from '../types';
import { IMAGES } from './images';

export const FEATURED_AUCTIONS: AuctionEvent[] = [
  {
    id: 'spring-showcase',
    title: 'Spring Key Issue Showcase',
    description: 'High-grade Golden, Silver & Bronze Age slabs.',
    image: IMAGES.xmen,
    lots: 148,
    status: 'Live Now',
    statusTone: 'primary',
    closesIn: '2d 14h 22m',
    currentBid: 780,
    minIncrement: 25,
    views: 342,
    bidsCount: 14,
    bidHistory: [
      { id: 'b1', bidder: 'SlabHunter99', amount: 780, time: '3 mins ago' },
      { id: 'b2', bidder: 'MutantCollector', amount: 755, time: '18 mins ago' },
      { id: 'b3', bidder: 'SilverAgeKing', amount: 730, time: '1 hour ago' },
    ],
  },
  {
    id: 'golden-precode',
    title: 'Golden Age Mystery & Pre-Code',
    description: 'Curated 1940s–1950s collector-owned runs.',
    image: IMAGES.harbor,
    lots: 64,
    status: 'Ending Soon',
    statusTone: 'warning',
    closesIn: '05h 40m',
    currentBid: 620,
    minIncrement: 20,
    views: 198,
    bidsCount: 11,
    bidHistory: [
      { id: 'b4', bidder: 'PreCodeFan', amount: 620, time: '5 mins ago' },
      { id: 'b5', bidder: 'VintageVault', amount: 600, time: '22 mins ago' },
      { id: 'b6', bidder: 'MysteryReads', amount: 580, time: '45 mins ago' },
    ],
  },
];

export const AUCTION_LOTS: AuctionLot[] = [
  { id: 'lot-spider', comicId: 'spider-300', title: 'Amazing Spider-Man #300', image: IMAGES.spider, bids: 18, timeLeft: '4h 12m', currentBid: 890, grade: 'CGC 9.6', weekly: true },
  { id: 'lot-batman', comicId: 'batman-404', title: 'Batman: Shadow #404', image: IMAGES.batman, bids: 9, timeLeft: '6h 45m', currentBid: 340, grade: 'CGC 9.4', weekly: true },
  { id: 'lot-harbor', comicId: 'harbor-12', title: 'Harbor Mystery #12', image: IMAGES.harbor, bids: 14, timeLeft: '1d 2h', currentBid: 620, grade: 'CBCS 7.5', weekly: true },
  { id: 'lot-xmen', comicId: 'xmen-12', title: 'Uncanny X-Men #12 (CGC 8.0)', image: IMAGES.xmen, bids: 14, timeLeft: '4h 12m', currentBid: 780, grade: 'CGC 8.0', weekly: false },
];

export const WEEKLY_LOTS = AUCTION_LOTS.filter((l) => l.weekly);