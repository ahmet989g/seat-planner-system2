// Original source path: /src/components/ui/Select/types.ts

import { forwardRef } from 'react';
import { SelectProps, Option } from './types';
import { cn } from '@/lib/utils';

export const Select = forwardRef<HTMLSelectElement, SelectProps>(({
  className,
  options,
  multiple,
  label,
  value,
  onChange,
  ...props
}, ref) => {
  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = multiple
      ? Array.from(e.target.selectedOptions, option => option.value)
      : e.target.value;

    onChange?.(value);
  };

  return (
    <div className="space-y-1.5">
      {label && (
        <label className="text-sm font-medium">{label}</label>
      )}
      <select
        ref={ref}
        className={cn(
          "w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring",
          className
        )}
        value={value}
        onChange={handleChange}
        multiple={multiple}
        {...props}
      >
        {options.map((option: Option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
});

Select.displayName = 'Select';