import { Link } from 'react-router-dom';
import type { AuctionLot } from '../../types';
import Badge from '../ui/Badge';
import { formatPrice, gradeTone } from '../../utils/format';

export default function LotCard({ lot, className = '' }: { lot: AuctionLot; className?: string }) {
  return (
    <Link
      to={`/auctions/${lot.id}`}
      className={`bg-surface-card border border-outline-variant rounded-md p-1.5 flex flex-col gap-1.5 hover:border-outline transition-colors duration-state-change ${className}`}
    >
      <div className="relative w-full aspect-[3/4] rounded-sm overflow-hidden bg-surface-container">
        <img src={lot.image} alt={lot.title} className="w-full h-full object-cover" />
      </div>
      <div className="flex flex-col gap-0.5 px-1 pb-1">
        <span className="font-body text-[11px] text-on-surface-variant tabular-nums">
          {lot.bids} bids • {lot.timeLeft}
        </span>
        <h3 className="font-title text-xs text-on-surface line-clamp-1">{lot.title}</h3>
        <div className="flex items-center justify-between pt-1">
          <span className="font-label text-xs text-on-surface tabular-nums">{formatPrice(lot.currentBid)}</span>
          <Badge tone={gradeTone(lot.grade)}>{lot.grade}</Badge>
        </div>
      </div>
    </Link>
  );
}