// Original source path: src/components/stage/Properties/DirectionToggle.tsx
'use client';

import { ToggleButton } from '@/components/ui/ToggleButton';
import { ArrowLeftRight } from 'lucide-react';

interface DirectionToggleProps {
  value: boolean;
  onChange: (value: boolean) => void;
}

export function DirectionToggle({ value, onChange }: DirectionToggleProps) {
  return (
    <div className="flex items-center justify-between gap-2">
      <label className="text-sm font-medium text-text whitespace-nowrap">
        Direction
      </label>

      <ToggleButton
        pressed={value}
        onPressedChange={onChange}
        variant="outline"
        size="sm"
        className="w-12"
      >
        <ArrowLeftRight
          className={`h-4 w-4 transition-transform ${value ? 'rotate-180' : ''}`}
        />
      </ToggleButton>
    </div>
  );
}