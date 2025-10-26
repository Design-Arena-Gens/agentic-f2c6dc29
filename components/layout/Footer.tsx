import Link from 'next/link';

const footerLinks = [
  { label: 'Privacy', href: '/privacy' },
  { label: 'Terms', href: '/terms' },
  { label: 'Press', href: '/press' }
];

export function Footer() {
  return (
    <footer className="border-t border-ivory/10 bg-ebony/80">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-12 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="font-display text-2xl tracking-[0.3em] text-saffron">LA DOCCE</h3>
          <p className="mt-2 max-w-sm text-sm text-ivory/60">
            Luxury Italian dining infused with the spirit of Kathmandu. Crafted with local ingredients, served with Tuscan finesse.
          </p>
        </div>
        <div className="flex flex-col gap-3 text-sm text-ivory/60 sm:items-end">
          <div className="flex gap-6">
            {footerLinks.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-saffron">
                {link.label}
              </Link>
            ))}
          </div>
          <p className="text-xs tracking-[0.4em] uppercase">© {new Date().getFullYear()} La Docce Kathmandu</p>
        </div>
      </div>
    </footer>
  );
}
