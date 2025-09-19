// Original source path: src/components/ui/NumberInput/index.tsx

import { forwardRef } from 'react';
import { NumberInputProps } from './types';
import { cn } from '@/lib/utils';
import { IconButton } from '../IconButton';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export const NumberInput = forwardRef<HTMLInputElement, NumberInputProps>(({
  label,
  value,
  onChange,
  min,
  max,
  step = 1,
  disabled = false,
  className,
  ...props
}, ref) => {
  const handleChange = (newValue: number) => {
    if (min !== undefined && newValue < min) newValue = min;
    if (max !== undefined && newValue > max) newValue = max;
    onChange?.(newValue);
  };

  return (
    <div className={cn("flex items-center justify-between gap-4", className)}>
      {label && (
        <label className="text-sm font-medium text-text whitespace-nowrap">
          {label}
        </label>
      )}

      <div className="flex items-center bg-white border rounded-md border-primary/20">
        <IconButton
          size="sm"
          variant="ghost"
          onClick={() => handleChange(Number(value) - step)}
          disabled={disabled || (min !== undefined && value <= min)}
        >
          <ChevronLeft className="h-4 w-4" />
        </IconButton>

        <input
          type="number"
          ref={ref}
          value={value}
          onChange={(e) => handleChange(Number(e.target.value))}
          className={cn(
            "w-16 text-center p-0 border-x border-primary/20 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none",
            "focus:outline-none focus:ring-2 focus:ring-primary/30",
            disabled && "opacity-50 cursor-not-allowed",
            "text-text"
          )}
          min={min}
          max={max}
          step={step}
          disabled={disabled}
          {...props}
        />

        <IconButton
          size="sm"
          variant="ghost"
          onClick={() => handleChange(Number(value) + step)}
          disabled={disabled || (max !== undefined && value >= max)}
        >
          <ChevronRight className="h-4 w-4" />
        </IconButton>
      </div>
    </div>
  );
});

NumberInput.displayName = 'NumberInput';