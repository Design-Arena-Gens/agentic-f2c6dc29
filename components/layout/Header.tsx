'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Button } from '../ui/Button';
import { useCart } from '../providers/CartProvider';
import { FiShoppingBag } from 'react-icons/fi';
import { HiOutlineMenu, HiOutlineX } from 'react-icons/hi';
import clsx from 'clsx';

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/menu', label: 'Menu' },
  { href: '/about', label: 'About' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/contact', label: 'Reservations' },
  { href: '/blog', label: 'Stories' }
];

interface HeaderProps {
  user: { id: string; name: string } | null;
}

export function Header({ user }: HeaderProps) {
  const pathname = usePathname();
  const { state } = useCart();
  const [open, setOpen] = useState(false);
  const cartCount = state.items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-ivory/10 bg-ebony/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="font-display text-2xl tracking-[0.25em] text-saffron">
          LA DOCCE
        </Link>
        <div className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={clsx('text-sm uppercase tracking-[0.25em] transition', {
                'text-saffron': pathname === item.href,
                'text-ivory/70 hover:text-saffron': pathname !== item.href
              })}
            >
              {item.label}
            </Link>
          ))}
        </div>
        <div className="hidden items-center gap-3 md:flex">
          {user ? (
            <Link href="/account" className="text-sm uppercase tracking-[0.3em] text-ivory/80 hover:text-saffron">
              {user.name.split(' ')[0]}
            </Link>
          ) : (
            <Link href="/auth/login" className="text-sm uppercase tracking-[0.3em] text-ivory/80 hover:text-saffron">
              Sign In
            </Link>
          )}
          <Link href="/checkout" aria-label="Cart" className="relative">
            <Button variant="secondary" size="sm" className="gap-2 px-5 font-semibold tracking-[0.3em]">
              <FiShoppingBag aria-hidden="true" />
              Cart
              {cartCount > 0 && (
                <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-saffron text-xs font-semibold text-ebony">
                  {cartCount}
                </span>
              )}
            </Button>
          </Link>
        </div>
        <button
          className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-2xl text-saffron md:hidden"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle navigation"
        >
          {open ? <HiOutlineX /> : <HiOutlineMenu />}
        </button>
      </nav>
      {open && (
        <div className="md:hidden">
          <div className="space-y-4 border-t border-white/10 bg-ebony/95 px-6 pb-6 pt-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                onClick={() => setOpen(false)}
                href={item.href}
                className={clsx('block text-sm uppercase tracking-[0.35em]', {
                  'text-saffron': pathname === item.href,
                  'text-ivory/80': pathname !== item.href
                })}
              >
                {item.label}
              </Link>
            ))}
            <div className="flex items-center justify-between">
              {user ? (
                <Link
                  href="/account"
                  onClick={() => setOpen(false)}
                  className="text-sm uppercase tracking-[0.3em] text-ivory/80"
                >
                  Account
                </Link>
              ) : (
                <Link
                  href="/auth/login"
                  onClick={() => setOpen(false)}
                  className="text-sm uppercase tracking-[0.3em] text-ivory/80"
                >
                  Sign In
                </Link>
              )}
              <Link href="/checkout" onClick={() => setOpen(false)} className="text-sm uppercase tracking-[0.3em] text-saffron">
                Cart ({cartCount})
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
