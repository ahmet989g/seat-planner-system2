// Original source path: /src/components/ui/ToggleButton/index.tsx

import * as React from "react";
import { cn } from "@/lib/utils";
import { ToggleButtonProps, ToggleButtonGroupProps } from "./types";

export const ToggleButton = React.forwardRef<HTMLButtonElement, ToggleButtonProps>(({
  className,
  variant = "default",
  size = "default",
  pressed,
  onPressedChange,
  children,
  ...props
}, ref) => {
  const baseStyles = "inline-flex items-center justify-center font-medium transition-colors";

  const variants = {
    default: cn(
      "bg-transparent",
      "data-[state=on]:bg-primary data-[state=on]:text-white",
      "hover:bg-primary/10"
    ),
    outline: cn(
      "border border-primary/20",
      "data-[state=on]:bg-primary data-[state=on]:text-white",
      "hover:bg-primary/10"
    ),
  };

  const sizes = {
    default: "h-10 px-4",
    sm: "h-8 px-2.5 text-sm",
    lg: "h-12 px-6",
  };

  return (
    <button
      ref={ref}
      type="button"
      role="switch"
      aria-pressed={pressed}
      data-state={pressed ? "on" : "off"}
      onClick={() => onPressedChange?.(!pressed)}
      className={cn(
        baseStyles,
        variants[variant],
        sizes[size],
        "rounded-md",
        "focus:outline-none focus:ring-2 focus:ring-primary/30",
        "disabled:pointer-events-none disabled:opacity-50",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
});

ToggleButton.displayName = "ToggleButton";

export function ToggleButtonGroup({
  children,
  variant,
  size,
  className,
}: ToggleButtonGroupProps) {
  return (
    <div
      className={cn(
        "inline-flex",
        className
      )}
    >
      {React.Children.map(children, (child) => {
        if (React.isValidElement(child)) {
          return React.cloneElement(child, {
            variant,
            size,
            className: cn(
              "rounded-none first:rounded-l-md last:rounded-r-md",
              child.props.className
            ),
          });
        }
        return child;
      })}
    </div>
  );
}