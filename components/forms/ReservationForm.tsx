'use client';

import { useForm } from 'react-hook-form';
import { Button } from '../ui/Button';
import { useState } from 'react';

interface ReservationFormValues {
  name: string;
  email: string;
  phone: string;
  partySize: number;
  reservationDate: string;
  message?: string;
}

export function ReservationForm({ userId }: { userId?: string }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm<ReservationFormValues>();
  const [status, setStatus] = useState<'idle' | 'success' | 'error' | 'loading'>('idle');

  const onSubmit = async (values: ReservationFormValues) => {
    setStatus('loading');
    try {
      const response = await fetch('/api/reservations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ ...values, userId })
      });

      if (!response.ok) {
        throw new Error('Failed to submit reservation');
      }

      setStatus('success');
      reset();
    } catch (error) {
      console.error(error);
      setStatus('error');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div>
        <label className="block text-xs uppercase tracking-[0.4em] text-ivory/60" htmlFor="name">
          Name
        </label>
        <input
          id="name"
          {...register('name', { required: true })}
          className="mt-2 w-full rounded-full border border-ivory/20 bg-transparent px-5 py-3 text-sm text-ivory focus:border-saffron focus:outline-none"
        />
        {errors.name && <p className="mt-1 text-xs text-red-400">Name is required.</p>}
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label className="block text-xs uppercase tracking-[0.4em] text-ivory/60" htmlFor="email">
            Email
          </label>
          <input
            id="email"
            type="email"
            {...register('email', { required: true })}
            className="mt-2 w-full rounded-full border border-ivory/20 bg-transparent px-5 py-3 text-sm text-ivory focus:border-saffron focus:outline-none"
          />
          {errors.email && <p className="mt-1 text-xs text-red-400">Email is required.</p>}
        </div>
        <div>
          <label className="block text-xs uppercase tracking-[0.4em] text-ivory/60" htmlFor="phone">
            Phone
          </label>
          <input
            id="phone"
            {...register('phone', { required: true })}
            className="mt-2 w-full rounded-full border border-ivory/20 bg-transparent px-5 py-3 text-sm text-ivory focus:border-saffron focus:outline-none"
          />
          {errors.phone && <p className="mt-1 text-xs text-red-400">Phone is required.</p>}
        </div>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label className="block text-xs uppercase tracking-[0.4em] text-ivory/60" htmlFor="partySize">
            Party Size
          </label>
          <input
            id="partySize"
            type="number"
            min={1}
            max={20}
            {...register('partySize', { required: true, valueAsNumber: true })}
            className="mt-2 w-full rounded-full border border-ivory/20 bg-transparent px-5 py-3 text-sm text-ivory focus:border-saffron focus:outline-none"
          />
          {errors.partySize && <p className="mt-1 text-xs text-red-400">Provide a party size.</p>}
        </div>
        <div>
          <label className="block text-xs uppercase tracking-[0.4em] text-ivory/60" htmlFor="reservationDate">
            Reservation Date
          </label>
          <input
            id="reservationDate"
            type="datetime-local"
            {...register('reservationDate', { required: true })}
            className="mt-2 w-full rounded-full border border-ivory/20 bg-transparent px-5 py-3 text-sm text-ivory focus:border-saffron focus:outline-none"
          />
          {errors.reservationDate && <p className="mt-1 text-xs text-red-400">Choose a reservation date.</p>}
        </div>
      </div>
      <div>
        <label className="block text-xs uppercase tracking-[0.4em] text-ivory/60" htmlFor="message">
          Occasion Details (Optional)
        </label>
        <textarea
          id="message"
          rows={4}
          {...register('message')}
          className="mt-2 w-full rounded-3xl border border-ivory/20 bg-transparent px-5 py-3 text-sm text-ivory focus:border-saffron focus:outline-none"
        />
      </div>
      <div className="flex items-center gap-4">
        <Button type="submit" variant="primary" size="lg" loading={status === 'loading'} className="tracking-[0.4em] uppercase">
          Book Experience
        </Button>
        {status === 'success' && <p className="text-sm text-green-400">Reservation received! We will confirm shortly.</p>}
        {status === 'error' && <p className="text-sm text-red-400">Something went wrong. Please try again.</p>}
      </div>
    </form>
  );
}
