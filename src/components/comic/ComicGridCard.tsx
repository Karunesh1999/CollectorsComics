import { Link } from 'react-router-dom';
import type { Comic } from '../../types';
import Badge from '../ui/Badge';
import FavoriteButton from '../ui/FavoriteButton';
import { formatPrice, gradeTone } from '../../utils/format';

export default function ComicGridCard({ comic }: { comic: Comic }) {
  const href = `/comic/${comic.id}`;
  return (
    <article className="bg-surface-card border border-outline-variant rounded-lg p-gutter-sm flex flex-col gap-gutter-sm h-full">
      <div className="relative w-full aspect-[2/3] rounded overflow-hidden bg-surface-container">
        <Link to={href} className="block w-full h-full">
          <img src={comic.image} alt={`${comic.title} ${comic.issue}`} className="w-full h-full object-cover" />
        </Link>
        <FavoriteButton comicId={comic.id} />
      </div>
      <Link to={href} className="flex-1 flex flex-col justify-between gap-gutter-xs px-gutter-xs pb-gutter-xs">
        <div>
          <span className="font-body text-body-sm text-on-surface-variant">
            {comic.publisher} • {comic.issue}
          </span>
          <h3 className="font-title text-title-sm text-on-surface line-clamp-1">{comic.title}</h3>
        </div>
        <div className="flex items-center justify-between pt-gutter-xs">
          <span className="font-label text-label-lg text-on-surface tabular-nums">{formatPrice(comic.price)}</span>
          <Badge tone={gradeTone(comic.grade)}>{comic.grade}</Badge>
        </div>
      </Link>
    </article>
  );
}
