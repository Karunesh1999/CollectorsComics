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
import ShopPage from './pages/ShopPage';
import ListingsPage from './pages/ListingsPage';
import ConsignmentsPage from './pages/ConsignmentsPage';
import NotificationsPage from './pages/NotificationsPage';
import SupportPage from './pages/SupportPage';
import SettingsPage from './pages/SettingsPage';

export default function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<HomePage />} />
        <Route path="marketplace" element={<MarketplacePage />} />
        <Route path="auctions" element={<AuctionsPage />} />
        <Route path="auctions/:auctionId" element={<AuctionDetailPage />} />
        <Route path="comic/:id" element={<ComicDetailsPage />} />
        <Route path="watchlist" element={<WatchlistPage />} />
        <Route path="profile" element={<ProfilePage />} />
        <Route path="orders" element={<OrdersPage />} />
        <Route path="shop" element={<ShopPage />} />
        <Route path="listings" element={<ListingsPage />} />
        <Route path="consignments" element={<ConsignmentsPage />} />
        <Route path="notifications" element={<NotificationsPage />} />
        <Route path="support" element={<SupportPage />} />
        <Route path="settings" element={<SettingsPage />} />
        <Route path="*" element={<HomePage />} />
      </Route>
    </Routes>
  );
}
