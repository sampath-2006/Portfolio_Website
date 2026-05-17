'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  glass?: boolean;
  hover?: boolean;
}

export function Card({ className, glass = true, hover = false, children, ...props }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-xl border border-white/10 bg-black/20 p-6 backdrop-blur-lg transition-smooth',
        glass && 'bg-glass/50',
        hover && 'hover:border-blue-500/50 hover:shadow-glow',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
