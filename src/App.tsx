import { Route, Routes } from 'react-router-dom';
import AppShell from './components/layout/AppShell';
import HomePage from './pages/HomePage';
import MarketplacePage from './pages/MarketplacePage';
import AuctionsPage from './pages/AuctionsPage';
import ComicDetailsPage from './pages/ComicDetailsPage';
import WatchlistPage from './pages/WatchlistPage';
import ProfilePage from './pages/ProfilePage';
import AuctionDetailPage from './pages/AuctionDetailPage';
import OrdersPage from './pages/OrdersPage';

export default function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<HomePage />} />
        <Route path="marketplace" element={<MarketplacePage />} />
        <Route path="auctions" element={<AuctionsPage />} />
        <Route path="comic/:id" element={<ComicDetailsPage />} />
        <Route path="watchlist" element={<WatchlistPage />} />
        <Route path="profile" element={<ProfilePage />} />
        <Route path="*" element={<HomePage />} />
        <Route path="/auctions" element={<AuctionsPage />} />
        <Route path="/auctions/:auctionId" element={<AuctionDetailPage />} />
        <Route path="/orders" element={<OrdersPage />} />
      </Route>
    </Routes>
  );
}
