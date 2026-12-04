import type { MenuGroup } from '../types';

export const USER = {
  name: 'Alex Mercer',
  email: 'alex.mercer@collectorsmail.com',
};

export const MENU_GROUPS: MenuGroup[] = [
  {
    title: 'Buying & Bidding',
    items: [
      { label: 'My Orders', icon: 'inventory_2', to: '#my-orders' },
      { label: 'My Bids', icon: 'gavel', to: '/auctions' },
      { label: 'My Watchlist', icon: 'bookmark_border', to: '/watchlist' },
    ],
  },
  {
    title: 'Seller & Consignment',
    items: [
      { label: 'My Shop', icon: 'store', to: '#my-shop' },
      { label: 'My Listings', icon: 'collections_bookmark', to: '#my-listings' },
      { label: 'Consignments', icon: 'verified', to: '#consignments', badge: 'Start' },
    ],
  },
  {
    title: 'Account & Support',
    items: [
      { label: 'Notifications', icon: 'notifications_none', to: '#notifications' },
      { label: 'Help & Support', icon: 'help_outline', to: '#help' },
      { label: 'Settings', icon: 'tune', to: '#settings' },
    ],
  },
];
