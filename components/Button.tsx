import { ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  children: React.ReactNode;
}

export function Button({ variant = 'primary', className, children, ...props }: ButtonProps) {
  const variants = {
    primary: 'bg-terracotta text-cream hover:bg-terracotta/90 shadow-sm',
    secondary: 'bg-cream text-espresso border border-warm-sand hover:bg-parchment',
    ghost: 'text-terracotta hover:text-terracotta/80'
  };

  return (
    <button
      className={cn(
        'px-5 py-2.5 rounded-[14px] transition-colors duration-200',
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
