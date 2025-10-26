import { NextResponse } from 'next/server';
import { prisma } from '../../../lib/prisma';
import { getRequestUser } from '../../../lib/auth';
import { PAYMENT_METHODS, DELIVERY_TYPES } from '../../../lib/constants';

export async function GET(request: Request) {
  const user = await getRequestUser(request);
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const orders = await prisma.order.findMany({
    where: { userId: user.id },
    include: {
      items: {
        include: {
          menuItem: true
        }
      }
    },
    orderBy: { createdAt: 'desc' }
  });

  return NextResponse.json({ orders });
}

export async function POST(request: Request) {
  try {
    const user = await getRequestUser(request);
    const body = await request.json();

    const {
      items,
      contactName,
      contactPhone,
      contactEmail,
      address,
      paymentMethod,
      deliveryType,
      notes
    } = body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ error: 'No items provided' }, { status: 400 });
    }

    const menuItems = await prisma.menuItem.findMany({
      where: { id: { in: items.map((item: any) => item.id) } }
    });

    const orderItems = items.map((item: any) => {
      const menu = menuItems.find((m) => m.id === item.id);
      if (!menu) {
        throw new Error('Invalid menu item');
      }
      return {
        menuItemId: menu.id,
        quantity: item.quantity,
        price: menu.price
      };
    });

    const total = orderItems.reduce((sum, item) => {
      return sum + Number(item.price) * item.quantity;
    }, 0);

    const validPayment = PAYMENT_METHODS.includes(paymentMethod)
      ? paymentMethod
      : 'CASH_ON_DELIVERY';
    const validDelivery = DELIVERY_TYPES.includes(deliveryType) ? deliveryType : 'DELIVERY';

    const order = await prisma.order.create({
      data: {
        contactName,
        contactPhone,
        contactEmail,
        address,
        paymentMethod: validPayment,
        deliveryType: validDelivery,
        notes,
        total,
        userId: user?.id,
        items: {
          create: orderItems
        }
      },
      include: {
        items: true
      }
    });

    return NextResponse.json({ order });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Unable to place order' }, { status: 500 });
  }
}
