// Original source path: /src/hooks/useCanvas.ts
"use client";

import { useState, useCallback, RefObject, useRef, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store';
import { AreaObject, Point, SeatGroupObject, SvgObject, TextObject } from '@/types/stage';
import { addObject, setSelectedObjects, TableObject, updateMultipleObjects } from '@/store/slices/stageSlice';
import { setSelectedTool } from '@/store/slices/toolSlice';
import { calculateTableSeats } from '@/lib/tableUtils';
import { useGuidelines } from './useGuidelines';

const SEAT_SIZE = 20;

interface UseCanvasProps {
  containerRef: RefObject<HTMLDivElement>;
  svgRef: RefObject<SVGSVGElement>;
}

export function useCanvas({ containerRef, svgRef }: UseCanvasProps) {
  const dispatch = useDispatch();
  const selectedTool = useSelector((state: RootState) => state.tool.selectedTool);
  const { seatSpacing } = useSelector((state: RootState) => state.toolProperties);
  const selectedObjectIds = useSelector((state: RootState) => state.stage.selectedObjectIds);
  const objects = useSelector((state: RootState) => state.stage.objects);
  const { isShiftPressed, isAltPressed } = useSelector((state: RootState) => state.keyboard);
  
  const [scale, setScale] = useState(1);
  const [isPanning, setIsPanning] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [panStart, setPanStart] = useState({ x: 0, y: 0 });
  const [startPoint, setStartPoint] = useState<Point | null>(null);
  const [dragStart, setDragStart] = useState<Point | null>(null);
  const [previewSeats, setPreviewSeats] = useState<Point[]>([]);
  const [dragOffset, setDragOffset] = useState({ dx: 0, dy: 0 });
  const [guideLines, setGuideLines] = useState<{
    centerLine: { x1: number; y1: number; x2: number; y2: number; color?: string } | null;
    verticalLines: Array<{ x1: number; y1: number; x2: number; y2: number; color?: string }>;
  }>({ centerLine: null, verticalLines: [] });

  // Guidelines hook'u
  const { updateGuidelines, getAreaToolGuidelines, getTableToolGuidelines, getMovingSeatGroupGuidelines } = useGuidelines({
    svgRef,
    startPoint,
    isDragging,
    selectedTool,
    isShiftPressed,
    dragOffset
  });

  const findNearestSnapPoint = useCallback((point: Point): Point | null => {
    if (isShiftPressed && isAltPressed) return null;

    const allSeats = objects.flatMap(obj => 
      obj.type === 'seatGroup' ? obj.properties.seats : []
    );

    const snapPoints: Point[] = [];
    const totalSpacing = SEAT_SIZE + seatSpacing;
    
    // Her koltuğun snap noktaları
    allSeats.forEach(seat => {
      snapPoints.push(
        { x: seat.x + totalSpacing, y: seat.y }, // sağ
        { x: seat.x - totalSpacing, y: seat.y }, // sol
        { x: seat.x, y: seat.y + totalSpacing }, // alt
        { x: seat.x, y: seat.y - totalSpacing }  // üst
      );
    });

    // İki koltuk arasındaki orta noktalar
    for (let i = 0; i < allSeats.length; i++) {
      for (let j = i + 1; j < allSeats.length; j++) {
        const seat1 = allSeats[i];
        const seat2 = allSeats[j];
        
        const dx = Math.abs(seat1.x - seat2.x);
        const dy = Math.abs(seat1.y - seat2.y);
        
        if (dx <= totalSpacing * 3 || dy <= totalSpacing * 3) {
          const midPoint = {
            x: (seat1.x + seat2.x) / 2,
            y: (seat1.y + seat2.y) / 2
          };

          snapPoints.push(
            { x: midPoint.x, y: midPoint.y + totalSpacing }, // alt
            { x: midPoint.x, y: midPoint.y - totalSpacing }, // üst
            { x: midPoint.x + totalSpacing, y: midPoint.y }, // sağ
            { x: midPoint.x - totalSpacing, y: midPoint.y }  // sol
          );
        }
      }
    }

    let nearestPoint = null;
    let minDistance = totalSpacing / 2;

    for (const snapPoint of snapPoints) {
      const distance = Math.sqrt(
        Math.pow(point.x - snapPoint.x, 2) + 
        Math.pow(point.y - snapPoint.y, 2)
      );

      if (distance < minDistance) {
        minDistance = distance;
        nearestPoint = snapPoint;
      }
    }

    return nearestPoint;
  }, [objects, isShiftPressed, isAltPressed, seatSpacing]);

  const createSeats = useCallback((start: Point, end: Point, useAngleSnap: boolean): Point[] => {
    if (!start) return [];

    const dx = end.x - start.x;
    const dy = end.y - start.y;
    let angle = Math.atan2(dy, dx);

    if (useAngleSnap && !isAltPressed) {
      let degrees = (angle * 180) / Math.PI;
      degrees = Math.round(degrees / 15) * 15;
      angle = (degrees * Math.PI) / 180;

      const distance = Math.sqrt(dx * dx + dy * dy);
      end = {
        x: start.x + distance * Math.cos(angle),
        y: start.y + distance * Math.sin(angle)
      };
    }

    const distance = Math.sqrt(dx * dx + dy * dy);
    const totalSpacing = SEAT_SIZE + seatSpacing;
    const numSeats = Math.max(1, Math.floor(distance / totalSpacing));

    // Label olmadan sadece pozisyonları oluştur
    return Array.from({ length: numSeats }, (_, i) => ({
      x: start.x + (i * totalSpacing * Math.cos(angle)),
      y: start.y + (i * totalSpacing * Math.sin(angle)),
      label: '' // Varsayılan olarak boş label
    }));
  }, [seatSpacing, isAltPressed]);

  const handleClick = useCallback((e: React.MouseEvent) => {
    if (selectedTool === 'selectTool') {
      const point = getSvgPoint(e, svgRef.current);
      
      // Tüm obje tipleri için tıklama kontrolü
      const clickedObject = objects.find(obj => {
        switch (obj.type) {
          case 'seatGroup':
            return obj.properties.seats.some(seat => {
              const dx = seat.x - point.x;
              const dy = seat.y - point.y;
              return Math.sqrt(dx * dx + dy * dy) < 20;
            });
          
          case 'text':
            const { x, y, fontSize, text, letterSpacing } = obj.properties;
            const textWidth = (text.length - 1) * letterSpacing + text.length * (fontSize / 1.5);
            const textHeight = fontSize;
            return (
              Math.abs(point.x - x) <= textWidth/2 &&
              Math.abs(point.y - y) <= textHeight/2
            );

          case 'area':
            const { x: areaX, y: areaY, width, height } = obj.properties;
            return (
              point.x >= areaX &&
              point.x <= areaX + width &&
              point.y >= areaY &&
              point.y <= areaY + height
            );

          default:
            return false;
        }
      });

      // Boş alana tıklandıysa ve shift basılı değilse seçimi temizle
      if (clickedObject) {
      if (isShiftPressed) {
        // Multi-select için mevcut seçime ekle/çıkar
        const newSelection = selectedObjectIds.includes(clickedObject.id)
          ? selectedObjectIds.filter(id => id !== clickedObject.id)
          : [...selectedObjectIds, clickedObject.id];
        dispatch(setSelectedObjects(newSelection));
      } else {
        // Tekli seçim
        dispatch(setSelectedObjects([clickedObject.id]));
      }
    } else if (!isShiftPressed) {
      // Boş alana tıklandıysa ve shift basılı değilse seçimi temizle
      dispatch(setSelectedObjects([]));
    }
    }
  }, [selectedTool, svgRef, objects, isShiftPressed, selectedObjectIds, dispatch]);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    if (e.button !== 0) return;

    const currentPoint = getSvgPoint(e, svgRef.current);
    const snapPoint = (!isShiftPressed || !isAltPressed) ? findNearestSnapPoint(currentPoint) : null;
    const finalPoint = snapPoint || currentPoint;

    if (selectedTool === 'rowTool') {
      if (!startPoint) {
        // İlk tıklama - başlangıç noktasını ayarla
        setStartPoint(finalPoint);
      } else {
        // İkinci tıklama - koltukları ekle
        const seats = createSeats(startPoint, finalPoint, isShiftPressed);
        if (seats.length > 0) {
          const newSeatGroup: Omit<SeatGroupObject, 'id'> = {
            type: 'seatGroup',
            properties: {
              seats: seats.map((seat, index) => ({
                ...seat,
                label: (index + 1).toString()
              })),
              seatDisplayType: 'Seat',
              categories: [],
              seatLabeling: 'sequential',
              startAt: 1,
              direction: false
            }
          };
          dispatch(addObject(newSeatGroup));
        }
        // State'i temizle
        setStartPoint(null);
        setPreviewSeats([]);
        setGuideLines({ centerLine: null, verticalLines: [] });
      }
    } else if (selectedTool === 'selectTool') {
      setDragStart(finalPoint);
      setIsDragging(true);
      setDragOffset({ dx: 0, dy: 0 });
    } else if (selectedTool === 'textTool') {
      const newText: Omit<TextObject, 'id'> = {
        type: 'text',
        properties: {
          text: 'New Text',
          x: currentPoint.x,
          y: currentPoint.y,
          fontSize: 24,
          fontColor: '#000000',
          fontWeight: 'normal',
          fontStyle: 'normal',
          rotate: 0,
          letterSpacing: 0
        }
      };
      
      // Text'i ekle
      const action = addObject(newText);
      dispatch(action);
      
      // Select tool'a geç
      dispatch(setSelectedTool('selectTool'));
    } else if (selectedTool === 'rectangularArea' || selectedTool === 'ellipticArea') {
      setStartPoint(finalPoint);
      setIsDragging(true);
      setDragOffset({ dx: 0, dy: 0 });
    } else if (selectedTool === 'roundTable') {
      const currentPoint = getSvgPoint(e, svgRef.current);
  
      const initialSeats = calculateTableSeats(
        currentPoint.x,  // x
        currentPoint.y,  // y
        6,              // chairs
        0,              // openSpaces
        31,             // radius
        0,              // rotation
        'sequential',   // seatLabeling
        1,              // startAt
        false           // direction
      );

      const newTable: Omit<TableObject, 'id'> = {
        type: 'table',
        properties: {
          x: currentPoint.x,
          y: currentPoint.y,
          shape: 'round',
          chairs: 6,
          openSpaces: 0,
          autoRadius: true,
          radius: 32,
          rotation: 0,
          sectionLabel: '',
          label: '',
          displayedLabel: '',
          isLabelVisible: true,
          seatLabeling: 'sequential',
          startAt: 1,
          direction: false,
          displayedType: 'Seat',
          categories: [],
          seats: initialSeats
        }
      };

      dispatch(addObject(newTable));
      dispatch(setSelectedTool('selectTool'));
    }
  }, [svgRef, selectedTool, startPoint, isShiftPressed, isAltPressed, findNearestSnapPoint, createSeats, dispatch]);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!svgRef.current) return;
    const currentPoint = getSvgPoint(e, svgRef.current);

    // Row Tool için özel preview mantığı
    if (selectedTool === 'rowTool') {
      const snapPoint = (!isShiftPressed || !isAltPressed) ? findNearestSnapPoint(currentPoint) : null;
      const finalPoint = snapPoint || currentPoint;

      if (startPoint) {
        const seats = createSeats(startPoint, finalPoint, isShiftPressed);
        setPreviewSeats(seats);
        setGuideLines(updateGuidelines(finalPoint, seats));
      } else {
        setPreviewSeats([finalPoint]);
        setGuideLines(updateGuidelines(finalPoint));
      }
      return;
    }

    // Diğer araçlar için mantık...
    if (isPanning && containerRef.current) {
      const dx = e.clientX - panStart.x;
      const dy = e.clientY - panStart.y;
      containerRef.current.scrollLeft -= dx;
      containerRef.current.scrollTop -= dy;
      setPanStart({ x: e.clientX, y: e.clientY });
      return;
    }

    if (isDragging) {
      if (dragStart) {
        const dx = currentPoint.x - dragStart.x;
        const dy = currentPoint.y - dragStart.y;
        setDragOffset({ dx, dy });

        // Guidelines güncellemesi
        if (selectedTool === 'selectTool' && selectedObjectIds.length > 0) {
          const selectedObject = objects.find(obj => selectedObjectIds.includes(obj.id));
          if (selectedObject?.type === 'area') {
            const { x, y, width, height } = selectedObject.properties;
            setGuideLines(getAreaToolGuidelines(
              x + dx,
              y + dy,
              width,
              height
            ));
          } else if (selectedObject?.type === 'table') {
            const { x, y, radius } = selectedObject.properties;
            setGuideLines(getTableToolGuidelines(
              x + dx,
              y + dy,
              radius * 2,
              radius * 2
            ));
          } else if (selectedObject?.type === 'seatGroup') {
            // Taşınan koltukların yeni pozisyonlarını hesapla
            const movedSeats = selectedObject.properties.seats.map(seat => ({
              x: seat.x + dx,
              y: seat.y + dy
            }));
            // Kılavuz çizgilerini güncelle
            setGuideLines(getMovingSeatGroupGuidelines(movedSeats));
          }
        } else {
          setGuideLines(updateGuidelines(currentPoint));
        }
      } else if (startPoint && (selectedTool === 'rectangularArea' || selectedTool === 'ellipticArea')) {
        const dx = currentPoint.x - startPoint.x;
        const dy = currentPoint.y - startPoint.y;
        setDragOffset({ dx, dy });
      }
    }
  }, [svgRef, selectedTool, isPanning, containerRef, isDragging, isShiftPressed, isAltPressed, findNearestSnapPoint, startPoint, createSeats, updateGuidelines, panStart.x, panStart.y, dragStart, selectedObjectIds, objects, getAreaToolGuidelines, getTableToolGuidelines, getMovingSeatGroupGuidelines]);

  const handleMouseUp = useCallback(() => {
    if (isDragging && dragStart) {
      // Object drag işlemi
      const updatedObjects = objects.map(obj => {
        if (selectedObjectIds.includes(obj.id)) {
          switch(obj.type) {
            case 'seatGroup':
              return {
                ...obj,
                properties: {
                  ...obj.properties,
                  seats: obj.properties.seats.map(seat => ({
                    ...seat,
                    x: seat.x + dragOffset.dx,
                    y: seat.y + dragOffset.dy
                  }))
                }
              };
            case 'text':
            case 'area':
              return {
                ...obj,
                properties: {
                  ...obj.properties,
                  x: obj.properties.x + dragOffset.dx,
                  y: obj.properties.y + dragOffset.dy
                }
              };
            case 'table':
              const { x, y, ...otherProps } = obj.properties;
              // Yeni pozisyonları hesapla
              const newX = x + dragOffset.dx;
              const newY = y + dragOffset.dy;
              
              // Koltukları yeni pozisyona göre güncelle
              const updatedSeats = calculateTableSeats(
                newX,
                newY,
                obj.properties.chairs,
                obj.properties.openSpaces,
                obj.properties.radius,
                obj.properties.rotation,
                obj.properties.seatLabeling,
                obj.properties.startAt,
                obj.properties.direction
              );

              return {
                ...obj,
                properties: {
                  ...otherProps,
                  x: newX,
                  y: newY,
                  seats: updatedSeats
                }
              };
            default:
              return obj;
          }
        }
        return obj;
      });

      dispatch(updateMultipleObjects(updatedObjects));
    } else if (isDragging && startPoint && (selectedTool === 'rectangularArea' || selectedTool === 'ellipticArea')) {
      // Area oluşturma
      if (Math.abs(dragOffset.dx) > 10 && Math.abs(dragOffset.dy) > 10) {
        const newArea: Omit<AreaObject, 'id'> = {
          type: 'area',
          properties: {
            shape: selectedTool === 'rectangularArea' ? 'rectangular' : 'elliptic',
            x: dragOffset.dx < 0 ? startPoint.x + dragOffset.dx : startPoint.x,
            y: dragOffset.dy < 0 ? startPoint.y + dragOffset.dy : startPoint.y,
            width: Math.abs(dragOffset.dx),
            height: Math.abs(dragOffset.dy),
            rotation: 0,
            cornerRadius: 0,
            backgroundColor: '#B0BEC5',
            textColor: '#000000',
            categories: [],
            label: '',
            displayedLabel: '',
            isLabelVisible: true,
            fontSize: 14,
            labelPositionX: 0,
            labelPositionY: 0,
            capacityType: 'General Admission',
            capacity: 0,
            hasCapacityLimits: false,  // yeni eklendi
            categoryLimits: [],         // yeni eklendi
          }
        };

        dispatch(addObject(newArea));

        dispatch(setSelectedTool('selectTool'));
      }
    }
      
    // State'leri temizle
    setIsDragging(false);
    setDragStart(null);
    //setStartPoint(null);
    setDragOffset({ dx: 0, dy: 0 });
    setGuideLines({ centerLine: null, verticalLines: [] });
  }, [isDragging, dragStart, dragOffset, objects, selectedObjectIds, selectedTool, startPoint, dispatch]);

  const handleCancel = useCallback(() => {
    if (selectedTool === 'rowTool') {
      setStartPoint(null);
      setPreviewSeats([]);
      setGuideLines({ centerLine: null, verticalLines: [] });
    }
  }, [selectedTool]);

  const getSvgPoint = (event: React.MouseEvent, svg: SVGSVGElement | null): Point => {
    if (!svg) return { x: 0, y: 0 };

    const CTM = svg.getScreenCTM();
    if (!CTM) return { x: 0, y: 0 };

    const point = svg.createSVGPoint();
    point.x = event.clientX;
    point.y = event.clientY;
    const svgPoint = point.matrixTransform(CTM.inverse());

    return { x: svgPoint.x, y: svgPoint.y };
  };

  return {
    scale,
    setScale,
    handleMouseDown,
    handleMouseMove,
    handleMouseUp,
    handleClick,
    handleCancel,
    previewSeats,
    guideLines,
    startPoint,
    isDragging,
    dragOffset,
    selectedTool
  };
}