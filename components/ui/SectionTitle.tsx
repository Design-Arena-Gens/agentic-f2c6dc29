import { ReactNode } from 'react';

interface SectionTitleProps {
  kicker?: string;
  title: string;
  description?: ReactNode;
  alignment?: 'left' | 'center';
}

export function SectionTitle({ kicker, title, description, alignment = 'center' }: SectionTitleProps) {
  return (
    <div className={alignment === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      {kicker ? (
        <p className="mb-3 text-sm uppercase tracking-[0.4em] text-saffron">{kicker}</p>
      ) : null}
      <h2 className="font-display text-4xl font-semibold text-ivory sm:text-5xl">{title}</h2>
      {description ? <p className="mt-4 text-lg text-ivory/75">{description}</p> : null}
    </div>
  );
}
