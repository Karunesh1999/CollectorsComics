import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';

interface WatchlistState {
  favorites: string[];
  saved: string[];
  followedLots: string[];
  isFavorite: (id: string) => boolean;
  isSaved: (id: string) => boolean;
  toggleFavorite: (id: string) => void;
  toggleSaved: (id: string) => void;
  unfollowLot: (id: string) => void;
}

const WatchlistContext = createContext<WatchlistState | null>(null);

const toggle = (list: string[], id: string) =>
  list.includes(id) ? list.filter((x) => x !== id) : [...list, id];

export function WatchlistProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [saved, setSaved] = useState<string[]>(['spider-300', 'batman-404']);
  const [followedLots, setFollowedLots] = useState<string[]>(['lot-xmen']);

  const toggleFavorite = useCallback((id: string) => setFavorites((l) => toggle(l, id)), []);
  const toggleSaved = useCallback((id: string) => setSaved((l) => toggle(l, id)), []);
  const unfollowLot = useCallback((id: string) => setFollowedLots((l) => l.filter((x) => x !== id)), []);

  const value = useMemo<WatchlistState>(
    () => ({
      favorites,
      saved,
      followedLots,
      isFavorite: (id) => favorites.includes(id),
      isSaved: (id) => saved.includes(id),
      toggleFavorite,
      toggleSaved,
      unfollowLot,
    }),
    [favorites, saved, followedLots, toggleFavorite, toggleSaved, unfollowLot],
  );

  return <WatchlistContext.Provider value={value}>{children}</WatchlistContext.Provider>;
}

export function useWatchlist() {
  const ctx = useContext(WatchlistContext);
  if (!ctx) throw new Error('useWatchlist must be used inside <WatchlistProvider>');
  return ctx;
}
