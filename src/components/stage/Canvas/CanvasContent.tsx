// Original source path: src/components/stage/CanvasContent.tsx
'use client';

import { memo, useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store';
import { StageElements } from './StageElements';
import { GuideLines } from './GuideLines';
import { setSelectedObjects } from '@/store/slices/stageSlice';
import { Point } from '@/types/stage';
import { PreviewCount } from './PreviewCount';

interface CanvasContentProps {
  svgRef: React.RefObject<SVGSVGElement>;
  scale: number;
  onMouseDown: (e: React.MouseEvent) => void;
  onMouseMove: (e: React.MouseEvent) => void;
  onMouseUp: () => void;
  onClick: (e: React.MouseEvent) => void;
  previewSeats: { x: number; y: number }[];
  guideLines: {
    centerLine: { x1: number; y1: number; x2: number; y2: number; color?: string } | null;
    verticalLines: Array<{ x1: number; y1: number; x2: number; y2: number; color?: string }>;
  };
  dragOffset: { dx: number; dy: number };
  isDragging: boolean;
  startPoint: Point | null;
  selectedTool: string | null;
}

const SEAT_SIZE = 20; // Sabit koltuk boyutu

export const CanvasContent = memo(function CanvasContent({
  svgRef,
  scale,
  onMouseDown,
  onMouseMove,
  onMouseUp,
  onClick,
  previewSeats,
  guideLines,
  startPoint,
  dragOffset,
  isDragging,
}: CanvasContentProps) {
  const stageObjects = useSelector((state: RootState) => state.stage.objects);
  const selectedIds = useSelector((state: RootState) => state.stage.selectedObjectIds);
  const selectedTool = useSelector((state: RootState) => state.tool.selectedTool);
  const lastAddedObject = useSelector((state: RootState) => state.stage.lastAddedObject);
  const dispatch = useDispatch();

  useEffect(() => {
    if (lastAddedObject?.type === 'text' || lastAddedObject?.type === 'area') {
      dispatch(setSelectedObjects([lastAddedObject.id]));
    }
  }, [lastAddedObject, dispatch]);

  // Preview için orta nokta hesapla
  const previewCenter = useMemo(() => {
    if (previewSeats.length <= 1) return null;

    const firstSeat = previewSeats[0];
    const lastSeat = previewSeats[previewSeats.length - 1];

    return {
      x: (firstSeat.x + lastSeat.x) / 2,
      y: (firstSeat.y + lastSeat.y) / 2
    };
  }, [previewSeats]);

  return (
    <svg
      ref={svgRef}
      className="w-full h-full"
      width={5000}
      height={5000}
      style={{
        transform: `scale(${scale})`,
        transformOrigin: 'center',
      }}
      onMouseDown={onMouseDown}
      onMouseMove={onMouseMove}
      onMouseUp={onMouseUp}
      onClick={onClick}
    >
      {/* Kılavuz çizgileri */}
      <GuideLines
        centerLine={guideLines.centerLine}
        verticalLines={guideLines.verticalLines}
      />

      {/* Koltuk önizlemeleri */}
      {previewSeats.length > 0 && (
        <g className="opacity-50">
          {previewSeats.map((seat, index) => (
            <rect
              key={`preview-${index}`}
              x={seat.x - SEAT_SIZE / 2}
              y={seat.y - SEAT_SIZE / 2}
              width={SEAT_SIZE}
              height={SEAT_SIZE}
              rx={6}
              fill="rgb(25, 118, 210)"
              className="pointer-events-none"
            />
          ))}
        </g>
      )}
      {previewCenter && (
        <PreviewCount
          count={previewSeats.length}
          position={previewCenter}
        />
      )}

      {/* Alan önizlemeleri */}
      {isDragging && startPoint && (selectedTool === 'rectangularArea' || selectedTool === 'ellipticArea') && (
        <g className="opacity-50">
          {selectedTool === 'rectangularArea' ? (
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
          ) : (
            <ellipse
              cx={startPoint.x + dragOffset.dx / 2}
              cy={startPoint.y + dragOffset.dy / 2}
              rx={Math.abs(dragOffset.dx / 2)}
              ry={Math.abs(dragOffset.dy / 2)}
              fill="rgba(176, 190, 197, 0.2)"
              stroke="#B0BEC5"
              strokeWidth={1}
              strokeDasharray="5,5"
              className="pointer-events-none"
            />
          )}
        </g>
      )}

      {/* Mevcut nesneler */}
      <StageElements
        objects={stageObjects}
        selectedIds={selectedIds}
        dragOffset={dragOffset}
      />
    </svg>
  );
});