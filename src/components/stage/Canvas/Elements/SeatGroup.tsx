// Original source path: src/components/stage/Canvas/Elements/SeatGroup.tsx
'use client';

import { useCallback, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { SeatGroupObject } from '@/store/slices/stageSlice';
import { setSelectedObjects } from '@/store/slices/stageSlice';
import { RootState, store } from '@/store';
import { setSelectedSeat } from '@/store/slices/seatSelectionEditorSlice';

interface SeatGroupProps {
  object: SeatGroupObject;
  isSelected: boolean;
  dragOffset?: { dx: number; dy: number };
}

const SEAT_SIZE = 20;

export function SeatGroup({ object, isSelected, dragOffset = { dx: 0, dy: 0 } }: SeatGroupProps) {
  const dispatch = useDispatch();
  const selectedTool = useSelector((state: RootState) => state.tool.selectedTool);
  const categories = useSelector((state: RootState) => state.toolProperties.categories);
  const { isShiftPressed } = useSelector((state: RootState) => state.keyboard);
  const selectedObjectIds = useSelector((state: RootState) => state.stage.selectedObjectIds);
  const selectedSeatInfo = useSelector((state: RootState) => state.seatSelectionEditor.selectedSeatInfo);

  // Transform matrix oluştur
  const transform = isSelected ? `matrix(1, 0, 0, 1, ${dragOffset.dx}, ${dragOffset.dy})` : '';

  const {
    seats,
    seatDisplayType = 'Seat',
    rowLabel = '',
    rowLabelPosition = '',
    curve = 0,
    categories: selectedCategoryIds = []
  } = object.properties;

  const seatStyle = useMemo(() => {
    if (selectedCategoryIds.length === 0) {
      return { fill: isSelected ? 'rgb(25, 118, 210)' : 'rgb(96, 125, 139)' };
    }

    if (selectedCategoryIds.length === 1) {
      const category = categories.find(c => c.id === selectedCategoryIds[0]);
      return { fill: category?.color || 'rgb(96, 125, 139)' };
    }

    // Çoklu kategori için gradientId oluştur
    const gradientId = `gradient-${object.id}`;
    return { fill: `url(#${gradientId})` };
  }, [selectedCategoryIds, categories, isSelected, object.id]);

  const handleClick = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedTool === 'selectTool') {
      if (isShiftPressed) {
        // Shift basılıyken mevcut seçimleri koru ve yeni seçimi ekle/çıkar
        const newSelection = selectedObjectIds.includes(object.id)
          ? selectedObjectIds.filter(id => id !== object.id)
          : [...selectedObjectIds, object.id];
        dispatch(setSelectedObjects(newSelection));
      } else {
        // Shift basılı değilken sadece bu nesneyi seç
        dispatch(setSelectedObjects([object.id]));
      }
    }
  }, [dispatch, isShiftPressed, object.id, selectedObjectIds, selectedTool]);

  const handleGroupClick = useCallback((e: React.MouseEvent) => {
    if (selectedTool === 'selectTool') {
      e.stopPropagation();
      if (isShiftPressed) {
        // Multi-select için mevcut seçime ekle/çıkar
        const newSelection = selectedObjectIds.includes(object.id)
          ? selectedObjectIds.filter(id => id !== object.id)
          : [...selectedObjectIds, object.id];
        dispatch(setSelectedObjects(newSelection));
      } else {
        // Tekli seçim
        dispatch(setSelectedObjects([object.id]));
      }
    }
  }, [dispatch, selectedTool, object.id, isShiftPressed, selectedObjectIds]);

  const handleSeatClick = useCallback((e: React.MouseEvent, seatIndex: number) => {
    e.stopPropagation(); // Event'in parent'a yayılmasını engelle

    if (selectedTool === 'selectTool') {
      // Koltuk tıklaması da grup seçimini tetiklesin
      handleGroupClick(e);
    } else if (selectedTool === 'selectSeats') {
      // Koltuk seçme modundaysa sadece koltuğu seç
      dispatch(setSelectedSeat({
        groupId: object.id,
        seatIndex
      }));
    }
  }, [dispatch, selectedTool, object.id, handleGroupClick]);

  // Koltukları curve değerine göre ayarla
  const applyCurve = (seat: { x: number; y: number }, index: number) => {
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
  };

  // Selection box sınırlarını hesapla
  const getSelectionBounds = () => {
    const curvedSeats = seats.map((seat, index) => applyCurve(seat, index));

    const minX = Math.min(...curvedSeats.map(s => s.x));
    const maxX = Math.max(...curvedSeats.map(s => s.x));
    const minY = Math.min(...curvedSeats.map(s => s.y));
    const maxY = Math.max(...curvedSeats.map(s => s.y));

    return {
      x: minX - (SEAT_SIZE / 2),
      y: minY - (SEAT_SIZE / 2),
      width: (maxX - minX) + (SEAT_SIZE),
      height: (maxY - minY) + (SEAT_SIZE)
    };
  };

  const renderSeat = (seat: { x: number; y: number; label?: string }, index: number) => {
    const curvedSeat = applyCurve(seat, index);

    // Bu koltuğun seçili olup olmadığını kontrol için
    const isSeatSelected = selectedSeatInfo?.groupId === object.id && selectedSeatInfo?.seatIndex === index;

    // seatStyle'ı koltuğun seçili olup olmamasına göre düzenleyelim
    const seatStyleWithSelection = {
      ...seatStyle,
      fill: isSeatSelected ? '#3d52a0' : seatStyle.fill,
      stroke: isSeatSelected ? '#3d52a0' : 'none',
      strokeWidth: isSeatSelected ? 2 : 0
    };

    return (
      <g
        key={index}
        onClick={(e) => {
          e.stopPropagation();
          if (selectedTool === 'selectTool') {
            handleClick(e);
          } else {
            handleSeatClick(e, index);
          }
        }}
        style={{ cursor: selectedTool === 'selectSeats' ? 'pointer' : 'default' }}
      >
        {/* Görünmez tıklama alanı */}
        <rect
          x={curvedSeat.x - SEAT_SIZE}
          y={curvedSeat.y - SEAT_SIZE}
          width={SEAT_SIZE * 2}
          height={SEAT_SIZE * 2}
          fill="transparent"
          className="cursor-pointer"
        />

        {/* Mevcut koltuk render kodu */}
        {(() => {
          switch (seatDisplayType) {
            case 'Chair':
              return (
                <rect
                  x={curvedSeat.x - SEAT_SIZE / 2}
                  y={curvedSeat.y - SEAT_SIZE / 2}
                  width={SEAT_SIZE}
                  height={SEAT_SIZE}
                  {...seatStyleWithSelection}
                />
              );

            case 'Stool':
              return (
                <polygon
                  points={`
                    ${curvedSeat.x},${curvedSeat.y - SEAT_SIZE / 2} 
                    ${curvedSeat.x + SEAT_SIZE / 2},${curvedSeat.y + SEAT_SIZE / 4} 
                    ${curvedSeat.x - SEAT_SIZE / 2},${curvedSeat.y + SEAT_SIZE / 4}
                  `}
                  {...seatStyleWithSelection}
                />
              );

            case 'Bench':
              return (
                <rect
                  x={curvedSeat.x - SEAT_SIZE}
                  y={curvedSeat.y - SEAT_SIZE / 4}
                  width={SEAT_SIZE * 2}
                  height={SEAT_SIZE / 2}
                  {...seatStyleWithSelection}
                />
              );

            default: // Standard seat
              return (
                <rect
                  x={curvedSeat.x - SEAT_SIZE / 2}
                  y={curvedSeat.y - SEAT_SIZE / 2}
                  width={SEAT_SIZE}
                  height={SEAT_SIZE}
                  rx={6}
                  {...seatStyleWithSelection}
                />
              );
          }
        })()}

        {seat.label && (
          <text
            x={curvedSeat.x}
            y={curvedSeat.y}
            textAnchor="middle"
            dominantBaseline="central"
            fill="white"
            fontSize="12"
            className="select-none pointer-events-none"
          >
            {seat.label}
          </text>
        )}
      </g>
    );
  };

  const renderRowLabel = () => {
    if (!rowLabel || !rowLabelPosition) return null;

    const firstSeat = applyCurve(seats[0], 0);
    const lastSeat = applyCurve(seats[seats.length - 1], seats.length - 1);
    const centerY = (firstSeat.y + lastSeat.y) / 2;

    return (
      <>
        {rowLabelPosition.includes('left') && (
          <text
            x={firstSeat.x - 30}
            y={centerY}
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
            x={lastSeat.x + 30}
            y={centerY}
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
    );
  };

  return (
    <g transform={transform}>
      <defs>
        {selectedCategoryIds.length > 1 && (
          <linearGradient
            id={`gradient-${object.id}`}
            gradientUnits="objectBoundingBox"
            x1="0"
            y1="0"
            x2="1"
            y2="0"
          >
            {selectedCategoryIds.map((categoryId, index) => {
              const category = categories.find(c => c.id === categoryId);
              const offset = `${(index * 100) / (selectedCategoryIds.length - 1)}%`;
              return (
                <stop
                  key={categoryId}
                  offset={offset}
                  stopColor={category?.color || 'rgb(96, 125, 139)'}
                />
              );
            })}
          </linearGradient>
        )}
      </defs>

      {/* Tıklanabilir ve sürüklenebilir alan */}
      {selectedTool === 'selectTool' && (
        <rect
          {...getSelectionBounds()}
          fill="transparent"
          style={{
            cursor: 'grab',
            pointerEvents: 'all'
          }}
          onClick={handleClick}
          className="pointer-events-auto" // Tıklanabilirliği garantile
        />
      )}

      {/* Koltukları render et */}
      <g className="pointer-events-auto"> {/* Koltuklara tıklamayı etkinleştir */}
        {seats.map((seat, index) => renderSeat(seat, index))}
        {renderRowLabel()}
      </g>

      {/* Selection box */}
      {isSelected && (
        <rect
          {...getSelectionBounds()}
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