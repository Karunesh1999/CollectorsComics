import { Link } from 'react-router-dom';
import type { Comic } from '../../types';
import Badge from '../ui/Badge';
import { ERA_LABELS, formatPrice, gradeTone } from '../../utils/format';

export default function ComicListItem({ comic }: { comic: Comic }) {
  return (
    <Link
      to={`/comic/${comic.id}`}
      className="bg-surface-card border border-outline-variant rounded-md p-gutter-sm flex items-center gap-gutter-md hover:border-outline transition-colors duration-state-change"
    >
      <img src={comic.image} alt={comic.title} className="w-16 aspect-[2/3] object-cover rounded-sm shrink-0" />
      <div className="flex-1 min-w-0 flex flex-col gap-gutter-xs">
        <span className="font-body text-body-sm text-on-surface-variant">
          {comic.publisher} • {ERA_LABELS[comic.era]}
        </span>
        <h3 className="font-title text-title-sm text-on-surface truncate">
          {comic.title} {comic.issue}
          {comic.note === '1st Print' ? ' (1st Print)' : ''}
        </h3>
        <div>
          <Badge tone={gradeTone(comic.grade)}>{comic.grade}</Badge>
        </div>
      </div>
      <span className="font-label text-label-lg text-on-surface tabular-nums pr-gutter-xs">{formatPrice(comic.price)}</span>
    </Link>
  );
}
