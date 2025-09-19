// src/components/stage/Canvas/PreviewElements.tsx
'use client';

import { useSelector } from 'react-redux';
import { RootState } from '@/store';
import { Point } from '@/types/stage';

interface PreviewElementsProps {
  selectedTool: string | null;
  startPoint: Point | null;
  dragOffset: { dx: number; dy: number };
}

interface PreviewSeat {
  x: number;
  y: number;
  label?: string;
}

export function PreviewElements({ selectedTool, startPoint, dragOffset }: PreviewElementsProps) {
  // Preview için ayrı bir interface ve state tanımlayalım
  const previewSeats = useSelector((state: RootState) =>
    state.stage.objects.find(obj => obj.type === 'seatGroup')?.properties.seats || []
  );

  if (!startPoint || !dragOffset) return null;

  switch (selectedTool) {
    case 'rowTool':
    case 'rowWithSegments':
    case 'multipleRows':
      return (
        <g className="opacity-50">
          {previewSeats.map((seat: PreviewSeat, index: number) => (
            <rect
              key={index}
              x={seat.x - 10}
              y={seat.y - 10}
              width={20}
              height={20}
              rx={6}
              fill="rgb(25, 118, 210)"
              className="pointer-events-none"
            />
          ))}
        </g>
      );

    case 'rectangularArea':
      return (
        <g className="preview-element">
          <rect
            x={Math.min(startPoint.x, startPoint.x + dragOffset.dx)}
            y={Math.min(startPoint.y, startPoint.y + dragOffset.dy)}
            width={Math.abs(dragOffset.dx)}
            height={Math.abs(dragOffset.dy)}
            fill="rgba(176, 190, 197, 0.2)"
            stroke="#B0BEC5"
            strokeWidth={1}
            strokeDasharray="5,5"
            className="pointer-events-none"
          />
        </g>
      );

    case 'ellipticArea':
      const cx = startPoint.x + dragOffset.dx / 2;
      const cy = startPoint.y + dragOffset.dy / 2;
      const rx = Math.abs(dragOffset.dx / 2);
      const ry = Math.abs(dragOffset.dy / 2);

      return (
        <g className="preview-element">
          <ellipse
            cx={cx}
            cy={cy}
            rx={rx}
            ry={ry}
            fill="rgba(176, 190, 197, 0.2)"
            stroke="#B0BEC5"
            strokeWidth={1}
            strokeDasharray="5,5"
            className="pointer-events-none"
          />
        </g>
      );

    default:
      return null;
  }
}