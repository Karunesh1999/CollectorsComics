import { Link } from 'react-router-dom';
import type { Comic } from '../../types';
import Badge from '../ui/Badge';
import FavoriteButton from '../ui/FavoriteButton';
import { formatPrice, gradeTone } from '../../utils/format';

export default function ComicGridCard({ comic, className = '' }: { comic: Comic; className?: string }) {
  const href = `/comic/${comic.id}`;
  return (
    <article className={`bg-surface-card border border-outline-variant rounded-md p-1.5 flex flex-col gap-1 hover:border-outline transition-colors duration-state-change ${className}`}>
      <div className="relative w-full aspect-square rounded-sm overflow-hidden bg-surface-container">
        <Link to={href} className="block w-full h-full">
          <img src={comic.image} alt={`${comic.title} ${comic.issue}`} className="w-full aspect-[3/4] object-cover" />
        </Link>
        <FavoriteButton comicId={comic.id} />
      </div>
      <Link to={href} className="flex-1 flex flex-col justify-between gap-0.5 px-0.5 pb-0.5">
        <div>
          <span className="font-body text-[10px] text-on-surface-variant tabular-nums block truncate">
            {comic.publisher} • {comic.issue}
          </span>
          <h3 className="font-title text-xs text-on-surface line-clamp-1">{comic.title}</h3>
        </div>
        <div className="flex items-center justify-between pt-0.5 gap-1">
          <span className="font-label text-[11px] text-on-surface tabular-nums shrink-0">{formatPrice(comic.price)}</span>
          <Badge tone={gradeTone(comic.grade)} className="whitespace-nowrap shrink-0 text-[10px] px-1.5 py-0.5">
            {comic.grade}
          </Badge>
        </div>
      </Link>
    </article>
  );
}