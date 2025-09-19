// Original source path: src/components/stage/Canvas/Elements/Text.tsx
'use client';

import { useSelector } from 'react-redux';
import { TextObject } from '@/store/slices/stageSlice';
import { RootState } from '@/store';

interface TextProps {
  object: TextObject;
  isSelected: boolean;
  dragOffset?: { dx: number; dy: number };
}

export function Text({ object, isSelected, dragOffset = { dx: 0, dy: 0 } }: TextProps) {
  const selectedTool = useSelector((state: RootState) => state.tool.selectedTool);
  const { text, x, y, fontSize, fontColor, fontWeight, fontStyle, rotate, letterSpacing } = object.properties;

  // Transform matrix oluştur
  const transform = isSelected
    ? `matrix(1, 0, 0, 1, ${dragOffset.dx}, ${dragOffset.dy})`
    : '';

  return (
    <g
      style={{ cursor: selectedTool === 'selectTool' ? 'move' : 'pointer' }}
      transform={transform}
    >
      <g transform={`rotate(${rotate} ${x} ${y})`}>
        <text
          x={x}
          y={y}
          fontSize={fontSize}
          fill={fontColor}
          fontWeight={fontWeight}
          fontStyle={fontStyle}
          letterSpacing={letterSpacing}
          textAnchor="middle"
          dominantBaseline="middle"
          className="select-none pointer-events-none"
        >
          {text}
        </text>

        {isSelected && (
          <rect
            x={x - (((text.length - 1) * letterSpacing + text.length * (fontSize / 1.5)) / 2)}
            y={y - fontSize / 2 - 3}
            width={(text.length - 1) * letterSpacing + text.length * (fontSize / 1.5)}
            height={fontSize + 4}
            fill="none"
            stroke="#1976D2"
            strokeWidth={1}
            strokeDasharray="2,2"
            className="pointer-events-none"
          />
        )}
      </g>
    </g>
  );
}