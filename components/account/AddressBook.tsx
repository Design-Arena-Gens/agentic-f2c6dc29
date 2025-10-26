'use client';

import { useState } from 'react';
import type { Address } from '@prisma/client';
import { Button } from '../ui/Button';

interface AddressBookProps {
  addresses: Address[];
}

export function AddressBook({ addresses: initialAddresses }: AddressBookProps) {
  const [addresses, setAddresses] = useState(initialAddresses);
  const [expanded, setExpanded] = useState(false);
  const [form, setForm] = useState({
    label: '',
    street: '',
    city: '',
    province: '',
    postalCode: '',
    country: 'Nepal',
    isDefault: false
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'error'>('idle');

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = event.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const saveAddress = async () => {
    setStatus('loading');
    try {
      const response = await fetch('/api/account/addresses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      if (!response.ok) {
        setStatus('error');
        return;
      }
      const result = await response.json();
      setAddresses((prev) => [result.address, ...prev]);
      setForm({ label: '', street: '', city: '', province: '', postalCode: '', country: 'Nepal', isDefault: false });
      setExpanded(false);
      setStatus('idle');
    } catch (error) {
      console.error(error);
      setStatus('error');
    }
  };

  const removeAddress = async (id: string) => {
    const response = await fetch(`/api/account/addresses?id=${id}`, { method: 'DELETE' });
    if (!response.ok) {
      return;
    }
    setAddresses((prev) => prev.filter((address) => address.id !== id));
  };

  return (
    <div className="rounded-3xl border border-ivory/10 bg-ebony/80 p-8 shadow-lg">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-3xl text-ivory">Addresses</h2>
        <Button variant="secondary" size="sm" onClick={() => setExpanded((prev) => !prev)}>
          {expanded ? 'Close' : 'Add New'}
        </Button>
      </div>
      {expanded && (
        <div className="mt-6 space-y-4 rounded-3xl border border-ivory/10 bg-ebony/70 p-6">
          <div className="grid gap-4 md:grid-cols-2">
            <input
              name="label"
              placeholder="Label (Home, Office)"
              value={form.label}
              onChange={handleChange}
              className="rounded-full border border-ivory/20 bg-transparent px-5 py-3 text-sm text-ivory focus:border-saffron focus:outline-none"
            />
            <input
              name="street"
              placeholder="Street"
              value={form.street}
              onChange={handleChange}
              className="rounded-full border border-ivory/20 bg-transparent px-5 py-3 text-sm text-ivory focus:border-saffron focus:outline-none"
            />
            <input
              name="city"
              placeholder="City"
              value={form.city}
              onChange={handleChange}
              className="rounded-full border border-ivory/20 bg-transparent px-5 py-3 text-sm text-ivory focus:border-saffron focus:outline-none"
            />
            <input
              name="province"
              placeholder="Province"
              value={form.province}
              onChange={handleChange}
              className="rounded-full border border-ivory/20 bg-transparent px-5 py-3 text-sm text-ivory focus:border-saffron focus:outline-none"
            />
            <input
              name="postalCode"
              placeholder="Postal Code"
              value={form.postalCode}
              onChange={handleChange}
              className="rounded-full border border-ivory/20 bg-transparent px-5 py-3 text-sm text-ivory focus:border-saffron focus:outline-none"
            />
            <input
              name="country"
              placeholder="Country"
              value={form.country}
              onChange={handleChange}
              className="rounded-full border border-ivory/20 bg-transparent px-5 py-3 text-sm text-ivory focus:border-saffron focus:outline-none"
            />
          </div>
          <label className="flex items-center gap-3 text-sm text-ivory/70">
            <input type="checkbox" name="isDefault" checked={form.isDefault} onChange={handleChange} className="h-4 w-4 accent-saffron" />
            Set as default
          </label>
          <div className="flex gap-3">
            <Button onClick={saveAddress} loading={status === 'loading'}>
              Save
            </Button>
            {status === 'error' && <p className="text-sm text-red-400">Unable to save address.</p>}
          </div>
        </div>
      )}
      <ul className="mt-6 space-y-4">
        {addresses.map((address) => (
          <li key={address.id} className="rounded-3xl border border-ivory/10 bg-ebony/70 p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="font-display text-xl text-ivory">{address.label}</p>
                <p className="text-sm text-ivory/70">
                  {address.street}, {address.city}, {address.province}
                </p>
                <p className="text-sm text-ivory/70">
                  {address.postalCode}, {address.country}
                </p>
                {address.isDefault && <span className="mt-2 inline-block rounded-full border border-saffron px-3 py-1 text-xs uppercase tracking-[0.3em] text-saffron">Default</span>}
              </div>
              <button
                type="button"
                onClick={() => removeAddress(address.id)}
                className="text-xs uppercase tracking-[0.3em] text-red-300"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
        {addresses.length === 0 && <p className="text-sm text-ivory/60">No addresses saved yet.</p>}
      </ul>
    </div>
  );
}
