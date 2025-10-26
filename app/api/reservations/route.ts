import { NextResponse } from 'next/server';
import { prisma } from '../../../lib/prisma';
import { getRequestUser } from '../../../lib/auth';

export async function POST(request: Request) {
  try {
    const user = await getRequestUser(request as any);
    const body = await request.json();
    const { name, email, phone, partySize, reservationDate, message, userId } = body;

    if (!name || !email || !phone || !partySize || !reservationDate) {
      return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
    }

    const reservation = await prisma.reservation.create({
      data: {
        name,
        email,
        phone,
        partySize: Number(partySize),
        reservationDate: new Date(reservationDate),
        message,
        userId: user?.id ?? userId ?? null
      }
    });

    return NextResponse.json({ reservation });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
