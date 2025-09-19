// Original source path: src/components/stage/Properties/PositionControl.tsx
'use client';

import { ToggleButton, ToggleButtonGroup } from '@/components/ui/ToggleButton';

interface PositionControlProps {
  value: string;
  onChange: (value: string) => void;
}

export function PositionControl({ value = '', onChange }: PositionControlProps) {
  const positions = (value || '').split(' ').filter(Boolean);

  const handleToggle = (position: 'left' | 'right') => {
    const newPositions = new Set(positions);
    if (newPositions.has(position)) {
      newPositions.delete(position);
    } else {
      newPositions.add(position);
    }

    const positionString = Array.from(newPositions).join(' ');
    onChange(positionString || 'none');
  };

  return (
    <div className="flex items-center justify-between gap-2">
      <label className="text-sm font-medium text-text whitespace-nowrap">
        Label Position
      </label>

      <ToggleButtonGroup size="sm" variant="outline" className="gap-1">
        <ToggleButton
          pressed={positions.includes('left')}
          onPressedChange={() => handleToggle('left')}
        >
          L
        </ToggleButton>

        <div className="flex items-center gap-0.5">
          {[1, 2, 3, 4, 5].map((i) => (
            <span
              key={i}
              className="w-1.5 h-1.5 rounded-full bg-primary/20"
            />
          ))}
        </div>

        <ToggleButton
          pressed={positions.includes('right')}
          onPressedChange={() => handleToggle('right')}
        >
          R
        </ToggleButton>
      </ToggleButtonGroup>
    </div>
  );
}