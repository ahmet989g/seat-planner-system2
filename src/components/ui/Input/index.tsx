// Original source path: src/components/ui/Input/index.tsx

import { forwardRef } from 'react';
import { cn } from '@/lib/utils';
import { InputProps } from './types';

export const Input = forwardRef<HTMLInputElement, InputProps>(({
  className,
  type = "text",
  ...props
}, ref) => {
  return (
    <input
      type={type}
      className={cn(
        "flex h-9 w-full rounded-md border border-primary/20 bg-white px-3 py-1",
        "text-sm text-text shadow-sm transition-colors",
        "focus:outline-none focus:ring-1 focus:ring-primary",
        "disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      ref={ref}
      {...props}
    />
  );
});

Input.displayName = "Input";