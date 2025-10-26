import { NextResponse } from 'next/server';
import { prisma } from '../../../../lib/prisma';
import { getRequestUser } from '../../../../lib/auth';

export async function GET(request: Request) {
  const user = await getRequestUser(request);
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const addresses = await prisma.address.findMany({ where: { userId: user.id }, orderBy: { createdAt: 'desc' } });
  return NextResponse.json({ addresses });
}

export async function POST(request: Request) {
  const user = await getRequestUser(request);
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await request.json();
  const { label, street, city, province, postalCode, country, isDefault } = body;

  if (!label || !street || !city || !province || !postalCode || !country) {
    return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
  }

  if (isDefault) {
    await prisma.address.updateMany({ where: { userId: user.id }, data: { isDefault: false } });
  }

  const address = await prisma.address.create({
    data: {
      label,
      street,
      city,
      province,
      postalCode,
      country,
      isDefault: Boolean(isDefault),
      userId: user.id
    }
  });

  return NextResponse.json({ address });
}

export async function DELETE(request: Request) {
  const user = await getRequestUser(request);
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');

  if (!id) {
    return NextResponse.json({ error: 'Missing address id' }, { status: 400 });
  }

  await prisma.address.delete({ where: { id } });
  return NextResponse.json({ success: true });
}
