/**
 * @file Badge.tsx
 * @description A small status indicator pill used on lesson cards and topic cards.
 * @page Used across Topic pages and Homepage
 */

import React from 'react';
import { cn } from '../../utils/cn';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'outline' | 'success' | 'warning';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ 
  children, 
  variant = 'default',
  className 
}) => {
  // --- Style Variants ---
  const variants = {
    default: "bg-charcoal text-cream",
    outline: "border border-amber-500/50 text-amber-500",
    success: "bg-forest-700/20 text-forest-700 border border-forest-700/30",
    warning: "bg-amber-500/10 text-amber-500 border border-amber-500/30",
  };

  return (
    <span className={cn(
      "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium",
      variants[variant],
      className
    )}>
      {children}
    </span>
  );
};
