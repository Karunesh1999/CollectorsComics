import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/layout/Header';
import PageMain from '../components/layout/PageMain';
import Icon from '../components/ui/Icon';
import Badge from '../components/ui/Badge';
import Tabs from '../components/ui/Tabs';
import { useOrders } from '../context/OrdersContext';
import type { Order, OrderStatus } from '../types';

type OrderTab = 'active' | 'history';

const STATUS_LABEL: Record<OrderStatus, string> = {
  confirmed: 'Confirmed',
  packed: 'Packed',
  shipped: 'Shipped',
  out_for_delivery: 'Out for Delivery',
  delivered: 'Delivered',
};

export default function OrdersPage() {
  const navigate = useNavigate();
  const { orders } = useOrders();
  const [tab, setTab] = useState<OrderTab>('active');
  const [expandedOrderId, setExpandedOrderId] = useState<string | null>(
    orders.find((o) => o.status !== 'delivered')?.id ?? null
  );

  const activeOrders = orders.filter((o) => o.status !== 'delivered');
  const historyOrders = orders.filter((o) => o.status === 'delivered');

  const displayedOrders = tab === 'active' ? activeOrders : historyOrders;

  const toggleTracking = (id: string) => {
    setExpandedOrderId((prev) => (prev === id ? null : id));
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
          <h1 className="font-headline text-headline-md text-on-surface">My Orders</h1>
        </div>
      </Header>

      <PageMain>
        <Tabs
          size="lg"
          value={tab}
          onChange={setTab}
          tabs={[
            { value: 'active', label: `Active (${activeOrders.length})` },
            { value: 'history', label: `History (${historyOrders.length})` },
          ]}
        />

        {displayedOrders.length === 0 ? (
          <div className="bg-surface-card border border-outline-variant rounded-xl p-gutter-lg text-center flex flex-col items-center gap-gutter-sm">
            <Icon name="local_shipping" className="text-3xl text-on-surface-variant" />
            <p className="font-body text-body-md text-on-surface-variant">
              {tab === 'active'
                ? 'Abhi koi active order nahi hai.'
                : 'Abhi tak koi delivered order nahi hai.'}
            </p>
          </div>
        ) : (
          <section
            aria-label={tab === 'active' ? 'Active Orders' : 'Order History'}
            className="flex flex-col gap-gutter-md pb-8"
          >
            {displayedOrders.map((order: Order) => {
              const isExpanded = expandedOrderId === order.id;
              const isDelivered = order.status === 'delivered';

              return (
                <article
                  key={order.id}
                  className="bg-surface-card border border-outline-variant rounded-xl p-gutter-md flex flex-col gap-gutter-md"
                >
                  {/* Order Top Info */}
                  <div className="flex items-start gap-gutter-md">
                    <img
                      src={order.image}
                      alt={order.comicTitle}
                      className="w-20 aspect-[2/3] object-cover rounded border border-outline-variant shrink-0"
                    />
                    <div className="flex-1 flex flex-col gap-gutter-xs">
                      <div className="flex items-center justify-between gap-gutter-xs">
                        <Badge tone={isDelivered ? 'primary' : 'warning'}>
                          {STATUS_LABEL[order.status]}
                        </Badge>
                        <span className="font-body text-body-xs text-on-surface-variant tabular-nums">
                          #{order.orderNumber}
                        </span>
                      </div>

                      <h2 className="font-headline text-title-md text-on-surface">
                        {order.comicTitle}
                      </h2>

                      <div className="flex items-center justify-between text-on-surface-variant">
                        <span className="font-body text-body-sm">{order.grade}</span>
                        <span className="font-headline text-title-sm text-on-surface tabular-nums">
                          ${order.price.toLocaleString()}
                        </span>
                      </div>

                      <div className="flex items-center gap-gutter-xs pt-1 text-on-surface-variant">
                        <Icon
                          name={isDelivered ? 'check_circle' : 'local_shipping'}
                          className="text-body-md"
                        />
                        <span className="font-label text-label-sm tabular-nums">
                          {isDelivered
                            ? `Delivered on ${order.deliveredDate}`
                            : `Est. delivery: ${order.estimatedDelivery}`}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Track / Details Toggle Button */}
                  <button
                    type="button"
                    onClick={() => toggleTracking(order.id)}
                    className={`w-full inline-flex items-center justify-center gap-2 py-2.5 px-gutter-md rounded-md font-label text-label-md transition-colors ${
                      isDelivered
                        ? 'border border-outline-variant text-on-surface hover:bg-surface'
                        : 'bg-primary text-on-primary hover:bg-secondary'
                    }`}
                  >
                    <Icon name="route" className="text-body-md" />
                    <span>
                      {isExpanded
                        ? 'Hide Tracking'
                        : isDelivered
                        ? 'View Delivery History'
                        : 'Track Order'}
                    </span>
                  </button>

                  {/* Tracking Timeline Stepper */}
                  {isExpanded && (
                    <div className="pt-gutter-sm border-t border-outline-variant flex flex-col gap-gutter-sm">
                      <div className="flex items-center justify-between text-on-surface-variant bg-surface p-2.5 rounded-lg">
                        <span className="font-body text-body-xs">
                          Carrier: <strong className="text-on-surface">{order.carrier}</strong>
                        </span>
                        <span className="font-body text-body-xs tabular-nums">
                          ID: <strong className="text-on-surface">{order.trackingNumber}</strong>
                        </span>
                      </div>

                      <ol className="flex flex-col gap-3 pl-2 pt-1">
                        {order.trackingSteps.map((step, index) => {
                          const isLast = index === order.trackingSteps.length - 1;
                          return (
                            <li key={step.label} className="relative flex items-start gap-3">
                              {/* Vertical Line */}
                              {!isLast && (
                                <span
                                  className={`absolute left-[7px] top-4 w-0.5 h-full ${
                                    step.completed ? 'bg-primary' : 'bg-outline-variant'
                                  }`}
                                />
                              )}

                              {/* Step Dot */}
                              <span
                                className={`relative z-10 mt-1 w-4 h-4 rounded-full border-2 shrink-0 ${
                                  step.completed
                                    ? 'bg-primary border-primary'
                                    : 'bg-surface border-outline-variant'
                                }`}
                              />

                              <div className="flex flex-col pb-1">
                                <span
                                  className={`font-label text-label-md ${
                                    step.completed
                                      ? 'text-on-surface'
                                      : 'text-on-surface-variant'
                                  }`}
                                >
                                  {step.label}
                                </span>
                                <span className="font-body text-body-xs text-on-surface-variant tabular-nums">
                                  {step.date}
                                </span>
                              </div>
                            </li>
                          );
                        })}
                      </ol>
                    </div>
                  )}
                </article>
              );
            })}
          </section>
        )}
      </PageMain>
    </>
  );
}