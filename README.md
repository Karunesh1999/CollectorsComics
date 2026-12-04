# Collectors Comics

Mobile-first comic marketplace & auction app — React 18 + Vite + TypeScript + Tailwind CSS 3.

## Run
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build
```

## Structure
```
src/
├── main.tsx / App.tsx        # entry, router
├── index.css                 # Tailwind layers + icon font fix
├── types/                    # shared TypeScript types
├── data/                     # mock data (comics, auctions, profile, images)
├── context/                  # WatchlistContext (favorites, saved, followed lots)
├── utils/                    # formatters
├── components/
│   ├── layout/               # AppShell, Header, PageMain, BottomNav
│   ├── ui/                   # Icon, Badge, Chip, Tabs, IconButton, FavoriteButton, SectionHeader
│   └── comic/                # ComicGridCard, ComicListItem, LotCard
└── pages/                    # Home, Marketplace, Auctions, ComicDetails, Watchlist, Profile
```

Routes: `/`, `/marketplace`, `/auctions`, `/comic/:id`, `/watchlist`, `/profile`.
