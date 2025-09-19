// src/components/seance/SeatSelectionCanvas/index.tsx
'use client';

import { useCallback, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store';
import { Plan } from '@/store/slices/plansSlice';
import { Seance } from '@/store/slices/seanceSlice';
import { toggleSeat } from '@/store/slices/seatSelectionSlice';
import { ZoomControls } from '@/components/stage/Canvas/ZoomControls';
import { GridBackground } from '@/components/stage/Canvas/GridBackground';
import SeanceCategoriesBox from '../SeanceCategoriesBox';

interface Props {
  plan: Plan;
  seance: Seance;
}

export function SeatSelectionCanvas({ plan, seance }: Props) {
  const dispatch = useDispatch();
  const selectedSeats = useSelector((state: RootState) => state.seatSelection.selectedSeats);
  const categories = useSelector((state: RootState) => state.toolProperties.categories);
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const [scale, setScale] = useState(1);

  const handleSeatClick = (seatId: string, label: string, categoryId: string, rowLabel?: string) => {
    const categoryPrice = seance.categoryPrices.find(cp => cp.categoryId === categoryId);
    if (categoryPrice) {
      const displayLabel = rowLabel ? `${rowLabel}-${label}` : label;
      dispatch(toggleSeat({
        id: seatId,
        label: displayLabel,
        categoryId,
        price: categoryPrice.price,
        rowLabel
      }));
    }
  };

  // Curve özelliğini uygulamak için helper fonksiyonu
  const applyCurve = useCallback((seat: { x: number; y: number }, curve: number, seats: any[]) => {
    if (curve === 0 || seats.length < 3) return seat;

    const firstSeat = seats[0];
    const lastSeat = seats[seats.length - 1];
    const rowWidth = lastSeat.x - firstSeat.x;
    const relativeX = (seat.x - firstSeat.x) / rowWidth;
    const displacement = Math.sin(Math.PI * relativeX) * curve;

    return {
      ...seat,
      y: seat.y - displacement
    };
  }, []);

  const getSeatColor = (categoryId: string, isSelected: boolean) => {
    if (isSelected) return 'rgb(25, 118, 210)';
    const category = categories.find(c => c.id === categoryId);
    return category?.color || 'rgb(96, 125, 139)';
  };

  return (
    <div className="relative h-full flex-1">
      <div
        ref={containerRef}
        className="w-full h-full overflow-hidden bg-white"
      >
        <GridBackground scale={scale} />

        <svg ref={svgRef} className="w-full h-full" width={5000} height={5000}>
          {plan.objects.map((object) => {
            if (object.type === 'seatGroup') {
              const { seats, rowLabel, rowLabelPosition, curve = 0 } = object.properties;
              const categoryId = object.properties.categories?.[0] || '';

              return (
                <g key={object.id}>
                  {seats.map((seat, index) => {
                    const seatId = `${object.id}-${index}`;
                    const isSelected = selectedSeats.some(s => s.id === seatId);
                    const curvedSeat = applyCurve(seat, curve, seats);

                    return (
                      <g
                        key={seatId}
                        onClick={() => handleSeatClick(seatId, seat.label || '', categoryId, rowLabel)}
                        style={{ cursor: 'pointer' }}
                      >
                        <rect
                          x={curvedSeat.x - 10}
                          y={curvedSeat.y - 10}
                          width={20}
                          height={20}
                          rx={6}
                          fill={getSeatColor(categoryId, isSelected)}
                          className="transition-colors"
                        />
                        {seat.label && (
                          <text
                            x={curvedSeat.x}
                            y={curvedSeat.y}
                            textAnchor="middle"
                            dominantBaseline="middle"
                            fill="white"
                            fontSize="12"
                            className="select-none pointer-events-none"
                          >
                            {seat.label}
                          </text>
                        )}
                      </g>
                    );
                  })}

                  {/* Row Labels */}
                  {rowLabel && rowLabelPosition && (
                    <>
                      {rowLabelPosition.includes('left') && (
                        <text
                          x={Math.min(...seats.map(s => s.x)) - 30}
                          y={(Math.min(...seats.map(s => s.y)) + Math.max(...seats.map(s => s.y))) / 2}
                          textAnchor="end"
                          dominantBaseline="middle"
                          fill="black"
                          fontSize="14"
                          className="select-none pointer-events-none"
                        >
                          {rowLabel}
                        </text>
                      )}
                      {rowLabelPosition.includes('right') && (
                        <text
                          x={Math.max(...seats.map(s => s.x)) + 30}
                          y={(Math.min(...seats.map(s => s.y)) + Math.max(...seats.map(s => s.y))) / 2}
                          textAnchor="start"
                          dominantBaseline="middle"
                          fill="black"
                          fontSize="14"
                          className="select-none pointer-events-none"
                        >
                          {rowLabel}
                        </text>
                      )}
                    </>
                  )}
                </g>
              );
            }
            if (object.type === 'text') {
              const { text, x, y, fontSize, fontColor, fontWeight, fontStyle, rotate, letterSpacing } = object.properties;

              return (
                <g key={object.id} transform={`rotate(${rotate} ${x} ${y})`}>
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
                </g>
              );
            }
            return null;
          })}
        </svg>
      </div>

      {/* Category Legend */}
      <SeanceCategoriesBox seance={seance} categories={categories} />

      <ZoomControls
        scale={scale}
        onZoomIn={() => setScale(prev => Math.min(prev + 0.1, 2))}
        onZoomOut={() => setScale(prev => Math.max(prev - 0.1, 0.1))}
      />
    </div>
  );
}