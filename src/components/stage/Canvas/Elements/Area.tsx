// Original source path: src/components/stage/Canvas/Elements/Area.tsx
'use client';

import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AreaObject } from '@/store/slices/stageSlice';
import { setSelectedObjects } from '@/store/slices/stageSlice';
import { RootState } from '@/store';

interface AreaProps {
  object: AreaObject;
  isSelected: boolean;
  dragOffset?: { dx: number; dy: number };
}

export function Area({ object, isSelected, dragOffset = { dx: 0, dy: 0 } }: AreaProps) {
  const dispatch = useDispatch();
  const selectedTool = useSelector((state: RootState) => state.tool.selectedTool);
  const isShiftPressed = useSelector((state: RootState) => state.keyboard.isShiftPressed);
  const selectedObjectIds = useSelector((state: RootState) => state.stage.selectedObjectIds);
  const { shape,
    x,
    y,
    width,
    height,
    rotation = 0,
    cornerRadius = 0,
    backgroundColor = '#B0BEC5',
    textColor = '#000000',
    label,
    displayedLabel,
    isLabelVisible,
    fontSize = 14,
    labelPositionX = 0,
    labelPositionY = 0 } = object.properties;

  const handleClick = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();

    // Only handle clicks when select tool is active
    if (selectedTool === 'selectTool') {
      if (isShiftPressed) {
        // Multi-select with shift key
        const newSelection = selectedObjectIds.includes(object.id)
          ? selectedObjectIds.filter(id => id !== object.id)
          : [...selectedObjectIds, object.id];
        dispatch(setSelectedObjects(newSelection));
      } else {
        // Single select
        dispatch(setSelectedObjects([object.id]));
      }
    }
  }, [dispatch, object.id, selectedTool, isShiftPressed, selectedObjectIds]);

  // Label pozisyonunu hesapla
  const labelX = x + width / 2 + labelPositionX;
  const labelY = y + height / 2 + labelPositionY;

  // Transform matrix oluştur
  const transform = isSelected ? `matrix(1, 0, 0, 1, ${dragOffset.dx}, ${dragOffset.dy})` : '';

  return (
    <g onClick={handleClick} transform={transform} style={{ cursor: selectedTool === 'selectTool' ? 'move' : 'pointer' }}>
      {/* Ana şekil */}
      {shape === 'rectangular' ? (
        <rect
          x={x}
          y={y}
          width={width}
          height={height}
          rx={cornerRadius}
          ry={cornerRadius}
          transform={`rotate(${rotation} ${x + width / 2} ${y + height / 2})`}
          fill={backgroundColor}
          stroke={isSelected ? '#1976D2' : '#B0BEC5'}
          strokeWidth={1}
        />
      ) : (
        <ellipse
          cx={x + width / 2}
          cy={y + height / 2}
          rx={width / 2}
          ry={height / 2}
          transform={`rotate(${rotation} ${x + width / 2} ${y + height / 2})`}
          fill={backgroundColor}
          stroke={isSelected ? '#1976D2' : '#B0BEC5'}
          strokeWidth={1}
        />
      )}

      {/* Label */}
      {isLabelVisible && (displayedLabel || label) && (
        <text
          x={labelX}
          y={labelY}
          fontSize={fontSize}
          textAnchor="middle"
          dominantBaseline="middle"
          transform={`rotate(${rotation} ${labelX} ${labelY})`}
          className="select-none pointer-events-none"
          fill={textColor}
        >
          {displayedLabel || label}
        </text>
      )}

      {/* Seçili durumda gösterilen sınırlar */}
      {isSelected && (
        <rect
          x={x}
          y={y}
          width={width}
          height={height}
          transform={`rotate(${rotation} ${x + width / 2} ${y + height / 2})`}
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