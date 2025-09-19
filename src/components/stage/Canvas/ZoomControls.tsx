// Original source path: src/components/stage/Canvas/ZoomControls.tsx
'use client';

import { Minus, Plus } from 'lucide-react';
import { IconButton } from '@/components/ui/IconButton';

interface ZoomControlsProps {
  scale: number;
  onZoomIn: () => void;
  onZoomOut: () => void;
}

export function ZoomControls({
  scale,
  onZoomIn,
  onZoomOut,
}: ZoomControlsProps) {
  const percentage = Math.round(scale * 100);

  return (
    <div className="absolute bottom-12 left-4 flex flex-col gap-2">
      <span className="text-xs text-center text-text">
        {percentage}%
      </span>

      <IconButton
        variant="default"
        size="sm"
        onClick={onZoomIn}
      >
        <Plus className="h-4 w-4" />
      </IconButton>

      <IconButton
        variant="default"
        size="sm"
        onClick={onZoomOut}
      >
        <Minus className="h-4 w-4" />
      </IconButton>
    </div>
  );
}