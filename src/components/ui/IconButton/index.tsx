// Original source path: src/components/ui/IconButton/index.tsx

import { forwardRef } from 'react';
import { cn } from '@/lib/utils';
import { IconButtonProps } from './types';

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(({
  className,
  variant = "default",
  size = "default",
  children,
  ...props
}, ref) => {
  const variants = {
    default: "bg-primary text-white hover:bg-primary/90",
    outline: "border border-primary bg-transparent hover:bg-primary/10",
    ghost: "text-primary hover:bg-primary/10",
    secondary: "bg-secondary text-white hover:bg-secondary/90",
  };

  const sizes = {
    default: "h-10 w-10",
    sm: "h-8 w-8",
    lg: "h-12 w-12",
  };

  return (
    <button
      type="button"
      className={cn(
        "inline-flex items-center justify-center rounded-md transition-colors",
        "focus:outline-none focus:ring-2 focus:ring-primary/30",
        "disabled:pointer-events-none disabled:opacity-50",
        variants[variant],
        sizes[size],
        className
      )}
      ref={ref}
      {...props}
    >
      {children}
    </button>
  );
});

IconButton.displayName = 'IconButton';