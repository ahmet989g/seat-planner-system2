// Original source path: /src/components/ui/Select/types.ts
import { SelectHTMLAttributes } from 'react';

export interface Option {
  value: string;
  label: string;
  startContent?: React.ReactNode;
}

export interface SelectProps<T = string> extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'onChange' | 'value'> {
  options: Option[];
  label?: string;
  multiple?: boolean;
  value: T;
  onChange: (value: T) => void;
}