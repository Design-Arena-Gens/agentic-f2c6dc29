'use client';

import { formatCurrency, formatDate } from '../../lib/format';
import type { OrderStatus } from '../../lib/constants';

interface OrderItemSummary {
  id: string;
  quantity: number;
  price: number;
  menuItem: {
    id: string;
    name: string;
  };
}

interface OrderSummary {
  id: string;
  status: OrderStatus;
  total: number;
  createdAt: string;
  address: string;
  items: OrderItemSummary[];
}

interface OrderHistoryProps {
  orders: OrderSummary[];
}

const statusLabels: Record<OrderStatus, string> = {
  PENDING: 'Pending',
  CONFIRMED: 'Confirmed',
  PREPARING: 'Preparing',
  READY: 'Ready',
  COMPLETED: 'Completed',
  CANCELLED: 'Cancelled'
};

export function OrderHistory({ orders }: OrderHistoryProps) {
  return (
    <div className="rounded-3xl border border-ivory/10 bg-ebony/80 p-8 shadow-lg">
      <h2 className="font-display text-3xl text-ivory">Order History</h2>
      <div className="mt-6 space-y-6">
        {orders.map((order) => (
          <article key={order.id} className="rounded-3xl border border-ivory/10 bg-ebony/70 p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-[0.4em] text-saffron">{formatDate(order.createdAt)}</p>
                <h3 className="font-display text-2xl text-ivory">Order #{order.id.slice(-6).toUpperCase()}</h3>
                <p className="text-sm text-ivory/70">{order.address}</p>
              </div>
              <div className="text-right">
                <span className="text-sm uppercase tracking-[0.4em] text-ivory/60">{statusLabels[order.status]}</span>
                <p className="mt-2 text-xl font-semibold text-saffron">{formatCurrency(order.total)}</p>
              </div>
            </div>
            <ul className="mt-4 space-y-2 text-sm text-ivory/70">
              {order.items.map((item) => (
                <li key={item.id} className="flex justify-between">
                  <span>
                    {item.menuItem.name} × {item.quantity}
                  </span>
                  <span>{formatCurrency(item.price * item.quantity)}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
        {orders.length === 0 && <p className="text-sm text-ivory/60">You haven&apos;t placed any orders yet.</p>}
      </div>
    </div>
  );
}
