import Icon from './Icon';
import { useWatchlist } from '../../context/WatchlistContext';

export default function FavoriteButton({ comicId }: { comicId: string }) {
  const { isFavorite, toggleFavorite } = useWatchlist();
  const active = isFavorite(comicId);
  return (
    <button
      type="button"
      aria-label="Toggle favorite"
      aria-pressed={active}
      onClick={(e) => {
        e.preventDefault();
        toggleFavorite(comicId);
      }}
      className={`absolute top-2 right-2 w-8 h-8 rounded-full border flex items-center justify-center text-on-surface ${
        active ? 'bg-secondary border-primary' : 'bg-surface-card border-outline-variant'
      }`}
    >
      <Icon name={active ? 'favorite' : 'favorite_border'} filled={active} className="text-body-md" />
    </button>
  );
}
