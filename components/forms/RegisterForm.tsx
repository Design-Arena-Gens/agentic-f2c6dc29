'use client';

import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Button } from '../ui/Button';

interface RegisterFormValues {
  name: string;
  email: string;
  password: string;
  phone?: string;
}

export function RegisterForm() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<RegisterFormValues>();
  const [status, setStatus] = useState<'idle' | 'loading' | 'error'>('idle');
  const [message, setMessage] = useState<string | null>(null);

  const onSubmit = async (values: RegisterFormValues) => {
    setStatus('loading');
    setMessage(null);
    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(values)
      });
      if (!response.ok) {
        const result = await response.json();
        setMessage(result.error ?? 'Unable to create account');
        setStatus('error');
        return;
      }
      router.push('/account');
      router.refresh();
    } catch (error) {
      console.error(error);
      setStatus('error');
      setMessage('Something went wrong.');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div>
        <label htmlFor="name" className="text-xs uppercase tracking-[0.4em] text-ivory/60">
          Full Name
        </label>
        <input
          id="name"
          {...register('name', { required: true })}
          className="mt-2 w-full rounded-full border border-ivory/20 bg-transparent px-5 py-3 text-sm text-ivory focus:border-saffron focus:outline-none"
        />
        {errors.name && <p className="mt-1 text-xs text-red-400">Name is required.</p>}
      </div>
      <div>
        <label htmlFor="email" className="text-xs uppercase tracking-[0.4em] text-ivory/60">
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
        <label htmlFor="password" className="text-xs uppercase tracking-[0.4em] text-ivory/60">
          Password
        </label>
        <input
          id="password"
          type="password"
          {...register('password', { required: true, minLength: 6 })}
          className="mt-2 w-full rounded-full border border-ivory/20 bg-transparent px-5 py-3 text-sm text-ivory focus:border-saffron focus:outline-none"
        />
        {errors.password && <p className="mt-1 text-xs text-red-400">Password should be at least 6 characters.</p>}
      </div>
      <div>
        <label htmlFor="phone" className="text-xs uppercase tracking-[0.4em] text-ivory/60">
          Phone (Optional)
        </label>
        <input
          id="phone"
          {...register('phone')}
          className="mt-2 w-full rounded-full border border-ivory/20 bg-transparent px-5 py-3 text-sm text-ivory focus:border-saffron focus:outline-none"
        />
      </div>
      {status === 'error' && message && <p className="text-sm text-red-400">{message}</p>}
      <Button type="submit" variant="primary" size="lg" loading={status === 'loading'} className="tracking-[0.4em] uppercase">
        Create Account
      </Button>
    </form>
  );
}
