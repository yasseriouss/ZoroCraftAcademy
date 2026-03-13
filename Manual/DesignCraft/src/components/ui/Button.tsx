/**
 * @file Button.tsx
 * @description Primary interactive element. Supports visual variants and standard button attributes.
 * @page Used globally (Hero, Forms, Cards)
 */

import React from 'react';
import { cn } from '../../utils/cn';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  className,
  variant = 'primary',
  size = 'md',
  children,
  ...props
}) => {
  // --- Style Maps ---
  const baseStyles = "inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 focus:ring-offset-charcoal disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-amber-500 text-charcoal hover:bg-amber-600 shadow-lg shadow-amber-500/20",
    secondary: "bg-charcoal border border-neutral-700 text-cream hover:bg-neutral-800",
    outline: "border-2 border-amber-500 text-amber-500 hover:bg-amber-500/10",
    ghost: "text-neutral-400 hover:text-cream hover:bg-white/5",
  };

  const sizes = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-5 py-2.5 text-base",
    lg: "px-8 py-4 text-lg",
  };

  return (
    <button
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </button>
  );
};
