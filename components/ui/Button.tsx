'use client';

import clsx from 'clsx';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { ReactNode } from 'react';

interface ButtonProps extends HTMLMotionProps<'button'> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  icon?: ReactNode;
  loading?: boolean;
  children?: ReactNode;
}

const baseStyles = 'relative inline-flex items-center justify-center rounded-full font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-saffron';

const variantStyles: Record<string, string> = {
  primary: 'bg-gradient-to-r from-amber-500 via-saffron to-amber-600 text-ebony shadow-glow hover:shadow-amber-500/50',
  secondary: 'bg-ebony text-ivory border border-saffron hover:bg-mahogany/70',
  ghost: 'bg-transparent text-ivory border border-transparent hover:border-saffron/60'
};

const sizeStyles: Record<string, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-7 py-3 text-lg'
};

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className,
  disabled,
  loading,
  icon,
  type = 'button',
  ...props
}: ButtonProps) {
  const isDisabled = disabled || loading;
  return (
    <motion.button
      whileHover={{ scale: isDisabled ? 1 : 1.02 }}
      whileTap={{ scale: isDisabled ? 1 : 0.98 }}
      disabled={isDisabled}
      className={clsx(baseStyles, variantStyles[variant], sizeStyles[size], className, {
        'opacity-75 cursor-not-allowed': isDisabled
      })}
      type={type}
      {...props}
    >
      <span className="flex items-center gap-2">
        {loading && (
          <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-ivory border-t-transparent" aria-hidden="true" />
        )}
        {icon}
        <span>{children}</span>
      </span>
    </motion.button>
  );
}
