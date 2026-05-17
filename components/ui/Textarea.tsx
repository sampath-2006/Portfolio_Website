'use client';

import React, { TextareaHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export function Textarea({ label, error, className, ...props }: TextareaProps) {
  return (
    <div className="w-full">
      {label && (
        <label className="mb-2 block text-sm font-medium text-foreground">
          {label}
        </label>
      )}
      <textarea
        className={cn(
          'w-full rounded-lg border border-white/20 bg-black/30 px-4 py-2.5 text-foreground placeholder-muted/50 transition-smooth focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 resize-none',
          error && 'border-red-500/50 focus:border-red-500 focus:ring-red-500/20',
          className
        )}
        {...props}
      />
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
}
