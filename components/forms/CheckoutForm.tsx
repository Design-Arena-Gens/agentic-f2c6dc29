'use client';

import { useForm } from 'react-hook-form';
import { useCart } from '../providers/CartProvider';
import { formatCurrency } from '../../lib/format';
import { Button } from '../ui/Button';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import type { Address } from '@prisma/client';
import { DELIVERY_TYPES, PAYMENT_METHODS } from '../../lib/constants';
import type { PaymentMethod, DeliveryType } from '../../lib/constants';

interface CheckoutFormProps {
  user?: { id: string; name: string; email: string; phone?: string } | null;
  addresses?: Address[];
}

interface CheckoutFormValues {
  contactName: string;
  contactEmail: string;
  contactPhone: string;
  address: string;
  paymentMethod: PaymentMethod;
  deliveryType: DeliveryType;
  notes?: string;
}

const paymentOptions: { label: string; value: PaymentMethod; description: string }[] = [
  {
    label: 'Khalti',
    value: 'KHALTI',
    description: 'Pay instantly via Khalti wallet.'
  },
  {
    label: 'eSewa',
    value: 'ESEWA',
    description: 'Secure online payment with eSewa.'
  },
  {
    label: 'Cash on Delivery',
    value: 'CASH_ON_DELIVERY',
    description: 'Settle upon receiving your order.'
  }
];

const deliveryOptions: { label: string; value: DeliveryType; description: string }[] = [
  {
    label: 'Luxury Home Delivery',
    value: 'DELIVERY',
    description: 'Presented in insulated artisanal packaging within Kathmandu valley.'
  },
  {
    label: 'Chef\'s Table Pickup',
    value: 'PICKUP',
    description: 'Collect from our concierge counter with a complimentary espresso.'
  }
];

export function CheckoutForm({ user, addresses = [] }: CheckoutFormProps) {
  const router = useRouter();
  const { state, setQuantity, removeItem, clear } = useCart();
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState<string | null>(null);

  const defaultAddress = addresses.find((address) => address.isDefault) ?? addresses[0];

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<CheckoutFormValues>({
    defaultValues: {
      contactName: user?.name ?? '',
      contactEmail: user?.email ?? '',
      contactPhone: user?.phone ?? '',
      address: defaultAddress
        ? `${defaultAddress.street}, ${defaultAddress.city}, ${defaultAddress.province}`
        : '',
      paymentMethod: 'KHALTI',
      deliveryType: 'DELIVERY'
    }
  });

  const total = state.items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const onSubmit = async (values: CheckoutFormValues) => {
    setStatus('loading');
    setMessage(null);
    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          ...values,
          items: state.items,
          paymentMethod: values.paymentMethod,
          deliveryType: values.deliveryType
        })
      });

      if (!response.ok) {
        const result = await response.json();
        setStatus('error');
        setMessage(result.error ?? 'Failed to place order');
        return;
      }

      clear();
      setStatus('success');
      setMessage('Grazie! Your order is being confirmed. Our concierge will reach out shortly.');
      router.refresh();
    } catch (error) {
      console.error(error);
      setStatus('error');
      setMessage('Unable to process order.');
    }
  };

  if (state.items.length === 0) {
    return (
      <div className="rounded-3xl border border-ivory/10 bg-ebony/80 p-10 text-center">
        <h2 className="font-display text-3xl text-saffron">Your cart is empty</h2>
        <p className="mt-4 text-sm text-ivory/70">Browse our menu and add dishes to craft your indulgent evening.</p>
        <Button className="mt-6" onClick={() => router.push('/menu')}>
          Explore Menu
        </Button>
      </div>
    );
  }

  return (
    <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
      <div className="space-y-10">
        <section className="rounded-3xl border border-ivory/10 bg-ebony/80 p-8">
          <h2 className="font-display text-2xl text-ivory">Your Selection</h2>
          <ul className="mt-6 space-y-6">
            {state.items.map((item) => (
              <li key={item.id} className="flex items-center gap-4">
                <div className="h-20 w-20 overflow-hidden rounded-2xl">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.imageUrl} alt={item.name} className="h-full w-full object-cover" />
                </div>
                <div className="flex-1">
                  <h3 className="font-display text-lg text-ivory">{item.name}</h3>
                  <p className="text-sm text-ivory/60">{formatCurrency(item.price)}</p>
                  <div className="mt-3 flex items-center gap-3">
                    <label className="text-xs text-ivory/60" htmlFor={`quantity-${item.id}`}>
                      Qty
                    </label>
                    <input
                      id={`quantity-${item.id}`}
                      type="number"
                      min={1}
                      max={10}
                      value={item.quantity}
                      onChange={(event) => {
                        const value = Number(event.target.value);
                        setQuantity(item.id, Number.isNaN(value) ? 1 : value);
                      }}
                      className="w-20 rounded-full border border-ivory/20 bg-transparent px-4 py-2 text-sm"
                    />
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      className="text-xs uppercase tracking-[0.35em] text-red-300"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex items-center justify-between border-t border-ivory/10 pt-6">
            <span className="text-lg uppercase tracking-[0.4em] text-ivory/70">Total</span>
            <span className="font-display text-3xl text-saffron">{formatCurrency(total)}</span>
          </div>
        </section>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          <section className="rounded-3xl border border-ivory/10 bg-ebony/80 p-8">
            <h2 className="font-display text-2xl text-ivory">Guest Details</h2>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <div>
                <label className="text-xs uppercase tracking-[0.4em] text-ivory/60" htmlFor="contactName">
                  Name
                </label>
                <input
                  id="contactName"
                  {...register('contactName', { required: true })}
                  className="mt-2 w-full rounded-full border border-ivory/20 bg-transparent px-5 py-3 text-sm text-ivory focus:border-saffron focus:outline-none"
                />
                {errors.contactName && <p className="mt-1 text-xs text-red-400">Required</p>}
              </div>
              <div>
                <label className="text-xs uppercase tracking-[0.4em] text-ivory/60" htmlFor="contactEmail">
                  Email
                </label>
                <input
                  id="contactEmail"
                  type="email"
                  {...register('contactEmail', { required: true })}
                  className="mt-2 w-full rounded-full border border-ivory/20 bg-transparent px-5 py-3 text-sm text-ivory focus:border-saffron focus:outline-none"
                />
                {errors.contactEmail && <p className="mt-1 text-xs text-red-400">Required</p>}
              </div>
              <div>
                <label className="text-xs uppercase tracking-[0.4em] text-ivory/60" htmlFor="contactPhone">
                  Phone
                </label>
                <input
                  id="contactPhone"
                  {...register('contactPhone', { required: true })}
                  className="mt-2 w-full rounded-full border border-ivory/20 bg-transparent px-5 py-3 text-sm text-ivory focus:border-saffron focus:outline-none"
                />
                {errors.contactPhone && <p className="mt-1 text-xs text-red-400">Required</p>}
              </div>
              <div>
                <label className="text-xs uppercase tracking-[0.4em] text-ivory/60" htmlFor="address">
                  Address
                </label>
                <input
                  id="address"
                  {...register('address', { required: true })}
                  className="mt-2 w-full rounded-full border border-ivory/20 bg-transparent px-5 py-3 text-sm text-ivory focus:border-saffron focus:outline-none"
                  list="address-list"
                />
                <datalist id="address-list">
                  {addresses.map((address) => (
                    <option key={address.id} value={`${address.street}, ${address.city}`}>
                      {address.label}
                    </option>
                  ))}
                </datalist>
                {errors.address && <p className="mt-1 text-xs text-red-400">Required</p>}
              </div>
            </div>
          </section>

          <section className="rounded-3xl border border-ivory/10 bg-ebony/80 p-8">
            <h2 className="font-display text-2xl text-ivory">Payment</h2>
            <div className="mt-6 space-y-4">
              {paymentOptions.map((option) => (
                <label
                  key={option.value}
                  className="flex cursor-pointer items-center gap-4 rounded-2xl border border-ivory/15 bg-ebony/70 p-4"
                >
                  <input
                    type="radio"
                    value={option.value}
                    {...register('paymentMethod', { required: true })}
                    className="h-4 w-4 accent-saffron"
                  />
                  <div>
                    <p className="font-semibold text-ivory">{option.label}</p>
                    <p className="text-sm text-ivory/60">{option.description}</p>
                  </div>
                </label>
              ))}
              {errors.paymentMethod && <p className="text-xs text-red-400">Select a payment method.</p>}
            </div>
          </section>

          <section className="rounded-3xl border border-ivory/10 bg-ebony/80 p-8">
            <h2 className="font-display text-2xl text-ivory">Delivery</h2>
            <div className="mt-6 space-y-4">
              {deliveryOptions.map((option) => (
                <label
                  key={option.value}
                  className="flex cursor-pointer items-center gap-4 rounded-2xl border border-ivory/15 bg-ebony/70 p-4"
                >
                  <input
                    type="radio"
                    value={option.value}
                    {...register('deliveryType', { required: true })}
                    className="h-4 w-4 accent-saffron"
                  />
                  <div>
                    <p className="font-semibold text-ivory">{option.label}</p>
                    <p className="text-sm text-ivory/60">{option.description}</p>
                  </div>
                </label>
              ))}
              {errors.deliveryType && <p className="text-xs text-red-400">Select delivery preference.</p>}
            </div>
            <label className="mt-6 block text-xs uppercase tracking-[0.4em] text-ivory/60" htmlFor="notes">
              Notes (Optional)
            </label>
            <textarea
              id="notes"
              rows={4}
              {...register('notes')}
              className="mt-2 w-full rounded-3xl border border-ivory/20 bg-transparent px-5 py-3 text-sm text-ivory focus:border-saffron focus:outline-none"
            />
          </section>

          <div className="flex flex-wrap items-center gap-4">
            <Button type="submit" variant="primary" size="lg" loading={status === 'loading'} className="tracking-[0.4em] uppercase">
              Confirm Order
            </Button>
            {status === 'success' && message && <p className="text-sm text-green-400">{message}</p>}
            {status === 'error' && message && <p className="text-sm text-red-400">{message}</p>}
          </div>
        </form>
      </div>

      <aside className="space-y-6">
        <div className="rounded-3xl border border-ivory/10 bg-mahogany/30 p-8">
          <h3 className="font-display text-2xl text-saffron">Need Assistance?</h3>
          <p className="mt-3 text-sm text-ivory/70">
            Our concierge team is available to curate wine pairings, table settings, and gifting notes.
          </p>
          <p className="mt-4 text-sm text-ivory/80">
            <strong>Call:</strong> +977-9801-DELIZIA
          </p>
          <p className="text-sm text-ivory/80">
            <strong>WhatsApp:</strong> +39-392-ITALIA
          </p>
        </div>
        <div className="rounded-3xl border border-ivory/10 bg-ebony/80 p-8">
          <h3 className="font-display text-2xl text-ivory">Why Guests Choose La Docce Delivery</h3>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-ivory/70">
            <li>Temperature-controlled packaging crafted with Nepali lokta paper.</li>
            <li>Complimentary amuse-bouche with every order.</li>
            <li>Real-time concierge updates via SMS and Viber.</li>
          </ul>
        </div>
      </aside>
    </div>
  );
}
