import { redirect } from 'next/navigation';
import { getSessionUser } from '../../lib/auth';
import { prisma } from '../../lib/prisma';
import { AddressBook } from '../../components/account/AddressBook';
import { OrderHistory } from '../../components/account/OrderHistory';
import { LogoutButton } from '../../components/account/LogoutButton';
import type { OrderStatus } from '../../lib/constants';

export default async function AccountPage() {
  const user = await getSessionUser();
  if (!user) {
    redirect('/auth/login');
  }

  const [addresses, orders] = await Promise.all([
    prisma.address.findMany({ where: { userId: user.id }, orderBy: { createdAt: 'desc' } }),
    prisma.order.findMany({
      where: { userId: user.id },
      include: {
        items: {
          include: {
            menuItem: true
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    })
  ]);

  const serializedOrders = orders.map((order) => ({
    id: order.id,
    status: order.status as OrderStatus,
    total: Number(order.total),
    createdAt: order.createdAt.toISOString(),
    address: order.address,
    items: order.items.map((item) => ({
      id: item.id,
      quantity: item.quantity,
      price: Number(item.price),
      menuItem: {
        id: item.menuItem.id,
        name: item.menuItem.name
      }
    }))
  }));

  return (
    <div className="bg-ebony">
      <section className="mx-auto max-w-6xl space-y-12 px-6 py-20">
        <div className="flex flex-col gap-4">
          <p className="text-sm uppercase tracking-[0.6em] text-saffron">Your Lounge</p>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h1 className="font-display text-5xl text-ivory">Benvenuta/o, {user.name.split(' ')[0]}</h1>
            <LogoutButton />
          </div>
          <p className="max-w-3xl text-lg text-ivory/70">Manage your addresses, review past orders, and receive invitations to private dégustations.</p>
        </div>
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
          <AddressBook addresses={addresses} />
          <OrderHistory orders={serializedOrders} />
        </div>
      </section>
    </div>
  );
}
