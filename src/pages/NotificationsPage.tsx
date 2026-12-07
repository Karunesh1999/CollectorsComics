import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/layout/Header';
import PageMain from '../components/layout/PageMain';
import Icon from '../components/ui/Icon';

type NotificationType = 'order' | 'bid' | 'auction' | 'price' | 'account';

interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  time: string;
  read: boolean;
  actionUrl?: string;
}

const MOCK_NOTIFICATIONS: Notification[] = [
  {
    id: 'n1',
    type: 'order',
    title: 'Order Shipped',
    message: 'Your order "Amazing Spider-Man #300" has been shipped. Track your package.',
    time: '2 hours ago',
    read: false,
    actionUrl: '/orders',
  },
  {
    id: 'n2',
    type: 'bid',
    title: 'Outbid!',
    message: 'You\'ve been outbid on "X-Men #12". Current bid: $850. Place a new bid to stay in the race.',
    time: '4 hours ago',
    read: false,
    actionUrl: '/profile/bids',
  },
  {
    id: 'n3',
    type: 'auction',
    title: 'Auction Ending Soon',
    message: 'The "Spring Key Issue Showcase" auction ends in 2 hours. Don\'t miss out!',
    time: '6 hours ago',
    read: false,
    actionUrl: '/profile/bids',
  },
  {
    id: 'n4',
    type: 'price',
    title: 'Price Drop Alert',
    message: 'A comic on your watchlist "Batman #404" just dropped from $450 to $380.',
    time: '1 day ago',
    read: true,
    actionUrl: '/watchlist',
  },
  {
    id: 'n5',
    type: 'order',
    title: 'Order Delivered',
    message: 'Your order "Harbor Mystery #12" has been delivered. Leave a review!',
    time: '2 days ago',
    read: true,
    actionUrl: '/orders',
  },
  {
    id: 'n6',
    type: 'bid',
    title: 'Bid Won!',
    message: 'Congratulations! You won the auction for "Amazing Spider-Man #300" at $780.',
    time: '3 days ago',
    read: true,
    actionUrl: '/orders',
  },
  {
    id: 'n7',
    type: 'account',
    title: 'Welcome to Collectors Comics!',
    message: 'Start exploring thousands of graded comics and auctions. Happy collecting!',
    time: '1 week ago',
    read: true,
    actionUrl: '/marketplace',
  },
];

const NOTIFICATION_ICONS: Record<NotificationType, string> = {
  order: 'local_shipping',
  bid: 'gavel',
  auction: 'trending_up',
  price: 'attach_money',
  account: 'account_circle',
};

export default function NotificationsPage() {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);
  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  const unreadCount = notifications.filter((n) => !n.read).length;
  const displayedNotifications = filter === 'unread' 
    ? notifications.filter((n) => !n.read) 
    : notifications;

  const markAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const deleteNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <>
      <Header>
        <div className="flex items-center gap-gutter-sm">
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Go back"
            className="p-2 rounded-full hover:bg-surface-card transition-colors"
          >
            <Icon name="arrow_back" className="text-on-surface" />
          </button>
          <h1 className="font-headline text-headline-md text-on-surface">Notifications</h1>
        </div>
        {unreadCount > 0 && (
          <button
            type="button"
            onClick={markAllAsRead}
            className="font-label text-label-md text-primary hover:underline"
          >
            Mark all as read
          </button>
        )}
      </Header>

      <PageMain>
        {/* Filter Tabs */}
        <div className="flex gap-gutter-sm mb-gutter-md">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`flex-1 py-gutter-sm px-gutter-md rounded-md font-label text-label-md transition-colors ${
              filter === 'all'
                ? 'bg-primary text-on-primary'
                : 'bg-surface-card border border-outline-variant text-on-surface'
            }`}
          >
            All ({notifications.length})
          </button>
          <button
            type="button"
            onClick={() => setFilter('unread')}
            className={`flex-1 py-gutter-sm px-gutter-md rounded-md font-label text-label-md transition-colors relative ${
              filter === 'unread'
                ? 'bg-primary text-on-primary'
                : 'bg-surface-card border border-outline-variant text-on-surface'
            }`}
          >
            Unread
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-error text-on-error text-body-xs flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>
        </div>

        {displayedNotifications.length === 0 ? (
          <div className="bg-surface-card border border-outline-variant rounded-xl p-gutter-lg text-center flex flex-col items-center gap-gutter-sm">
            <Icon name="notifications_none" className="text-3xl text-on-surface-variant" />
            <p className="font-body text-body-md text-on-surface-variant">
              {filter === 'unread' ? 'No unread notifications.' : 'No notifications yet.'}
            </p>
          </div>
        ) : (
          <section aria-label="Notifications list" className="flex flex-col gap-gutter-sm pb-8">
            {displayedNotifications.map((notification) => (
              <article
                key={notification.id}
                className={`border rounded-2xl p-3.5 flex items-start gap-3 transition-colors ${
                  notification.read
                    ? 'bg-surface-card border-outline-variant'
                    : 'bg-primary-container/15 border-primary/50'
                }`}
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                  notification.read ? 'bg-surface-container' : 'bg-primary/15'
                }`}>
                  <Icon
                    name={NOTIFICATION_ICONS[notification.type]}
                    className={`text-lg ${notification.read ? 'text-on-surface-variant' : 'text-on-surface'}`}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-1.5 min-w-0 pt-0.5">
                      <h2 className="font-title text-sm font-semibold text-on-surface truncate">{notification.title}</h2>
                      {!notification.read && (
                        <span className="w-2 h-2 rounded-full bg-primary shrink-0" />
                      )}
                    </div>
                    <div className="flex items-center gap-0.5 shrink-0 -mt-1 -mr-1">
                      {!notification.read && (
                        <button
                          type="button"
                          onClick={() => markAsRead(notification.id)}
                          aria-label="Mark as read"
                          className="p-1 rounded-full hover:bg-surface-container text-on-surface-variant hover:text-on-surface transition-colors"
                        >
                          <Icon name="check" className="text-base" />
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => deleteNotification(notification.id)}
                        aria-label="Delete notification"
                        className="p-1 rounded-full hover:bg-surface-container text-on-surface-variant hover:text-on-surface transition-colors"
                      >
                        <Icon name="close" className="text-base" />
                      </button>
                    </div>
                  </div>
                  <p className="font-body text-xs text-on-surface-variant mt-0.5 leading-relaxed line-clamp-2">
                    {notification.message}
                  </p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="font-body text-[11px] text-on-surface-variant">
                      {notification.time}
                    </span>
                    {notification.actionUrl && (
                      <button
                        type="button"
                        onClick={() => navigate(notification.actionUrl!)}
                        className="font-label text-xs font-semibold text-on-surface hover:text-primary transition-colors"
                      >
                        View →
                      </button>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </section>
        )}
      </PageMain>
    </>
  );
}