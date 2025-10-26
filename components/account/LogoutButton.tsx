'use client';

import { Button } from '../ui/Button';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export function LogoutButton() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const logout = async () => {
    setLoading(true);
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/');
    router.refresh();
  };

  return (
    <Button variant="ghost" size="sm" onClick={logout} loading={loading} className="border border-ivory/20 uppercase tracking-[0.3em]">
      Sign Out
    </Button>
  );
}
