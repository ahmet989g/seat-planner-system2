// Original source path: src/components/ui/Divider/index.tsx

import { cn } from '@/lib/utils';

interface DividerProps {
  className?: string;
  orientation?: 'horizontal' | 'vertical';
}

export function Divider({
  className,
  orientation = 'horizontal'
}: DividerProps) {
  return (
    <div
      className={cn(
        'bg-primary/10',
        orientation === 'horizontal' ? 'h-[1px] w-full my-4' : 'w-[1px] h-full mx-4',
        className
      )}
    />
  );
}