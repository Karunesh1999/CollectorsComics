export type Era = 'golden' | 'silver' | 'bronze' | 'copper' | 'modern';
export type Collection = 'featured' | 'recent' | 'popular';

export interface Comic {
  id: string;
  title: string;
  issue: string;
  publisher: string;
  image: string;
  price: number;
  grade: string; // e.g. "CGC 9.8" or "Raw NM"
  graded: boolean;
  era: Era;
  year: number;
  collections: Collection[];
  note?: string;
  description?: string;
  certNumber?: string;
}

export interface BidEntry {
  id: string;
  bidder: string;
  amount: number;
  time: string;
  isUser?: boolean;
}

export interface AuctionEvent {
  id: string;
  title: string;
  description: string;
  image: string;
  lots: number;
  status: string;
  statusTone: 'primary' | 'warning';
  closesIn: string;
  currentBid: number;
  minIncrement: number;
  views: number;
  bidsCount: number;
  bidHistory: BidEntry[];
}

export interface AuctionLot {
  id: string;
  comicId: string;
  title: string;
  image: string;
  bids: number;
  timeLeft: string;
  currentBid: number;
  grade: string;
  weekly: boolean;
}

export interface MenuItem {
  label: string;
  icon: string;
  to: string;
  badge?: string;
}

export interface MenuGroup {
  title: string;
  items: MenuItem[];
}

export type OrderStatus =
  | 'confirmed'
  | 'packed'
  | 'shipped'
  | 'out_for_delivery'
  | 'delivered';

export interface TrackingStep {
  label: string;
  date: string;
  completed: boolean;
}

export interface Order {
  id: string;
  orderNumber: string;
  comicTitle: string;
  grade: string;
  image: string;
  price: number;
  orderDate: string;
  estimatedDelivery?: string;
  deliveredDate?: string;
  status: OrderStatus;
  carrier: string;
  trackingNumber: string;
  trackingSteps: TrackingStep[];
}