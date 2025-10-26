import { getSessionUser } from '../../lib/auth';
import { prisma } from '../../lib/prisma';
import { CheckoutForm } from '../../components/forms/CheckoutForm';

export default async function CheckoutPage() {
  const user = await getSessionUser();
  const addresses = user
    ? await prisma.address.findMany({ where: { userId: user.id }, orderBy: { createdAt: 'desc' } })
    : [];

  return (
    <div className="bg-ebony">
      <section className="mx-auto max-w-6xl space-y-10 px-6 py-20">
        <div className="space-y-4">
          <p className="text-sm uppercase tracking-[0.6em] text-saffron">Checkout</p>
          <h1 className="font-display text-5xl text-ivory">Complete Your Culinary Journey</h1>
          <p className="max-w-3xl text-lg text-ivory/70">
            Select your preferred payment method and delivery style. Our concierge ensures every detail mirrors the elegance of dining at La Docce.
          </p>
        </div>
        <CheckoutForm
          user={user ? { id: user.id, name: user.name, email: user.email, phone: user.phone ?? undefined } : null}
          addresses={addresses}
        />
      </section>
    </div>
  );
}
