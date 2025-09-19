// src/components/stage/Canvas/Elements/Table/index.tsx

import { useDispatch, useSelector } from 'react-redux';
import { TableObject } from '@/types/stage';
import { RootState } from '@/store';
import { getSeatLabel } from '@/lib/seatLabeling';
import { setSelectedObjects } from '@/store/slices/stageSlice';
import { useCallback } from 'react';

interface TableProps {
  object: TableObject;
  isSelected: boolean;
  dragOffset?: { dx: number; dy: number };
}

// src/components/stage/Canvas/Elements/Table/index.tsx

export function Table({ object, isSelected, dragOffset = { dx: 0, dy: 0 } }: TableProps) {
  const dispatch = useDispatch(); // Dispatch'i ekleyelim
  const selectedTool = useSelector((state: RootState) => state.tool.selectedTool);
  const { isShiftPressed } = useSelector((state: RootState) => state.keyboard);
  const selectedObjectIds = useSelector((state: RootState) => state.stage.selectedObjectIds);

  const {
    x,
    y,
    radius,
    chairs,
    openSpaces,
    rotation,
    label,
    isLabelVisible,
    seats
  } = object.properties;

  const handleClick = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedTool === 'selectTool') {
      if (isShiftPressed) {
        const newSelection = selectedObjectIds.includes(object.id)
          ? selectedObjectIds.filter(id => id !== object.id)
          : [...selectedObjectIds, object.id];
        dispatch(setSelectedObjects(newSelection));
      } else {
        dispatch(setSelectedObjects([object.id]));
      }
    }
  }, [dispatch, isShiftPressed, object.id, selectedObjectIds, selectedTool]);

  const transform = isSelected
    ? `matrix(1, 0, 0, 1, ${dragOffset.dx}, ${dragOffset.dy})`
    : '';

  return (
    <g
      onClick={handleClick}
      style={{ cursor: selectedTool === 'selectTool' ? 'move' : 'pointer' }}
      transform={transform}
    >
      <g transform={`rotate(${rotation} ${x} ${y})`}>
        {/* Tıklanabilir arka plan dairesi */}
        <circle
          cx={x}
          cy={y}
          r={radius + 25} // Tıklanabilir alanı biraz daha geniş tutuyoruz
          fill="transparent"
          className="cursor-pointer"
        />

        {/* Masa */}
        <circle
          cx={x}
          cy={y}
          r={radius}
          fill="#3d52a0"
          stroke="#abbdff"
          strokeWidth={2}
          className="pointer-events-none"
        />

        {/* Masa Etiketi */}
        {isLabelVisible && label && (
          <text
            x={x}
            y={y}
            textAnchor="middle"
            dominantBaseline="middle"
            fill="white"
            fontSize={12}
            className="pointer-events-none"
          >
            {label}
          </text>
        )}

        {/* Koltuklar */}
        {seats.map((seat, index) => (
          <g key={index} className="pointer-events-none">
            <rect
              x={seat.x - 10}
              y={seat.y - 10}
              width={20}
              height={20}
              rx={6}
              fill="#607D8B"
            />
            {seat.label && (
              <text
                x={seat.x}
                y={seat.y}
                textAnchor="middle"
                dominantBaseline="middle"
                fill="white"
                fontSize={12}
              >
                {seat.label}
              </text>
            )}
          </g>
        ))}
      </g>

      {/* Seçim çerçevesi */}
      {isSelected && (
        <rect
          x={x - radius - 25}
          y={y - radius - 25}
          width={(radius + 25) * 2}
          height={(radius + 25) * 2}
          fill="none"
          stroke="#1976D2"
          strokeWidth={1}
          strokeDasharray="2,2"
          className="pointer-events-none"
        />
      )}
    </g>
  );
}