import { Link } from 'react-router-dom';
import type { AuctionLot } from '../../types';
import Badge from '../ui/Badge';
import { formatPrice, gradeTone } from '../../utils/format';

export default function LotCard({ lot, className = '' }: { lot: AuctionLot; className?: string }) {
  return (
    <Link
      to={`/comic/${lot.comicId}`}
      className={`bg-surface-card border border-outline-variant rounded-lg p-gutter-sm flex flex-col gap-gutter-sm hover:border-outline transition-colors duration-state-change ${className}`}
    >
      <div className="relative w-full aspect-[2/3] rounded overflow-hidden bg-surface-container">
        <img src={lot.image} alt={lot.title} className="w-full h-full object-cover" />
      </div>
      <div className="flex flex-col gap-gutter-xs px-gutter-xs pb-gutter-xs">
        <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
          {lot.bids} bids • {lot.timeLeft}
        </span>
        <h3 className="font-title text-title-sm text-on-surface line-clamp-1">{lot.title}</h3>
        <div className="flex items-center justify-between pt-gutter-xs">
          <span className="font-label text-label-lg text-on-surface tabular-nums">{formatPrice(lot.currentBid)}</span>
          <Badge tone={gradeTone(lot.grade)}>{lot.grade}</Badge>
        </div>
      </div>
    </Link>
  );
}
