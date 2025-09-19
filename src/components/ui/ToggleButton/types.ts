// Original source path: /src/components/ui/ToggleButton/types.ts
import { ButtonHTMLAttributes } from "react";

export interface ToggleButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  pressed?: boolean;
  onPressedChange?: (pressed: boolean) => void;
  variant?: 'default' | 'outline';
  size?: 'default' | 'sm' | 'lg';
}

export interface ToggleButtonGroupProps {
  children: React.ReactNode;
  variant?: ToggleButtonProps['variant'];
  size?: ToggleButtonProps['size'];
  className?: string;
}