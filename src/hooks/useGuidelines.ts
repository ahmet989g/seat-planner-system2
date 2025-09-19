// src/hooks/useGuidelines.ts
import { RefObject, useCallback } from 'react';
import { GuideLines, Point } from '@/types/stage';

interface UseGuidelinesProps {
  svgRef: RefObject<SVGSVGElement>;
  startPoint: Point | null;
  isDragging: boolean;
  selectedTool: string | null;
  isShiftPressed: boolean;
  dragOffset: { dx: number; dy: number };
}

export const useGuidelines = ({
  svgRef,
  startPoint,
  isDragging,
  selectedTool,
  isShiftPressed,
  dragOffset,
}: UseGuidelinesProps) => {

  const getBaseSvgDimensions = useCallback(() => {
    if (!svgRef.current) return { width: 5000, height: 5000 };
    return {
      width: svgRef.current.width.baseVal.value || 5000,
      height: svgRef.current.height.baseVal.value || 5000
    };
  }, [svgRef]);

  const getRowToolGuidelines = useCallback((current: Point, seats: Point[] = []): GuideLines => {
    const { width: svgWidth, height: svgHeight } = getBaseSvgDimensions();

    if (!startPoint || seats.length === 0) {
      return {
        centerLine: {
          x1: -svgWidth,
          y1: current.y,
          x2: svgWidth * 2,
          y2: current.y,
          color: "#FF3D00"
        },
        verticalLines: [{
          x1: current.x,
          y1: -svgHeight,
          x2: current.x,
          y2: svgHeight * 2,
          color: "#81D4FA"
        }]
      };
    }

    const firstSeat = seats[0];
    const lastSeat = seats[seats.length - 1];
    const dx = lastSeat.x - firstSeat.x;
    const dy = lastSeat.y - firstSeat.y;
    const angle = Math.atan2(dy, dx);
    const perpAngle = angle + Math.PI / 2;
    const lineLength = svgHeight;
    const extendFactor = svgWidth;

    return {
      centerLine: {
        x1: firstSeat.x - Math.cos(angle) * extendFactor,
        y1: firstSeat.y - Math.sin(angle) * extendFactor,
        x2: lastSeat.x + Math.cos(angle) * extendFactor,
        y2: lastSeat.y + Math.sin(angle) * extendFactor,
        color: isShiftPressed ? "#A5D6A7" : "#FF3D00"
      },
      verticalLines: [
        {
          x1: firstSeat.x - Math.cos(perpAngle) * lineLength,
          y1: firstSeat.y - Math.sin(perpAngle) * lineLength,
          x2: firstSeat.x + Math.cos(perpAngle) * lineLength,
          y2: firstSeat.y + Math.sin(perpAngle) * lineLength,
          color: "#81D4FA"
        },
        {
          x1: lastSeat.x - Math.cos(perpAngle) * lineLength,
          y1: lastSeat.y - Math.sin(perpAngle) * lineLength,
          x2: lastSeat.x + Math.cos(perpAngle) * lineLength,
          y2: lastSeat.y + Math.sin(perpAngle) * lineLength,
          color: "#81D4FA"
        }
      ]
    };
  }, [startPoint, isShiftPressed, getBaseSvgDimensions]);

  const getMovingSeatGroupGuidelines = useCallback((seats: Point[]): GuideLines => {
    const { width: svgWidth, height: svgHeight } = getBaseSvgDimensions();

    // İlk ve son koltuğu bul
    const firstSeat = seats[0];
    const lastSeat = seats[seats.length - 1];

    // Koltukların doğrultusunu hesapla
    const dx = lastSeat.x - firstSeat.x;
    const dy = lastSeat.y - firstSeat.y;
    const angle = Math.atan2(dy, dx);
    const perpAngle = angle + Math.PI / 2;

    const lineLength = svgHeight;
    const extendFactor = svgWidth;

    // Kırmızı çizgi için parametreler (koltukların ortasından geçen)
    const centerLineStartX = firstSeat.x - Math.cos(angle) * extendFactor;
    const centerLineStartY = firstSeat.y - Math.sin(angle) * extendFactor;
    const centerLineEndX = lastSeat.x + Math.cos(angle) * extendFactor;
    const centerLineEndY = lastSeat.y + Math.sin(angle) * extendFactor;

    return {
      centerLine: {
        x1: centerLineStartX,
        y1: centerLineStartY,
        x2: centerLineEndX,
        y2: centerLineEndY,
        color: "#FF3D00"
      },
      verticalLines: [
        // İlk koltuk için dikey çizgi
        {
          x1: firstSeat.x - Math.cos(perpAngle) * lineLength,
          y1: firstSeat.y - Math.sin(perpAngle) * lineLength,
          x2: firstSeat.x + Math.cos(perpAngle) * lineLength,
          y2: firstSeat.y + Math.sin(perpAngle) * lineLength,
          color: "#81D4FA"
        },
        // Son koltuk için dikey çizgi
        {
          x1: lastSeat.x - Math.cos(perpAngle) * lineLength,
          y1: lastSeat.y - Math.sin(perpAngle) * lineLength,
          x2: lastSeat.x + Math.cos(perpAngle) * lineLength,
          y2: lastSeat.y + Math.sin(perpAngle) * lineLength,
          color: "#81D4FA"
        }
      ]
    };
  }, [getBaseSvgDimensions]);

  const getAreaToolGuidelines = useCallback((x: number, y: number, width: number, height: number): GuideLines => {
    const { width: svgWidth, height: svgHeight } = getBaseSvgDimensions();
    const centerX = x + width / 2;
    const centerY = y + height / 2;

    return {
      centerLine: null,
      verticalLines: [
        // Merkez çizgileri (kırmızı)
        {
          x1: centerX,
          y1: -svgHeight,
          x2: centerX,
          y2: svgHeight * 2,
          color: "#FF3D00"
        },
        {
          x1: -svgWidth,
          y1: centerY,
          x2: svgWidth * 2,
          y2: centerY,
          color: "#FF3D00"
        },
        // Kenar çizgileri (mavi)
        {
          x1: x,
          y1: -svgHeight,
          x2: x,
          y2: svgHeight * 2,
          color: "#81D4FA"
        },
        {
          x1: x + width,
          y1: -svgHeight,
          x2: x + width,
          y2: svgHeight * 2,
          color: "#81D4FA"
        },
        {
          x1: -svgWidth,
          y1: y,
          x2: svgWidth * 2,
          y2: y,
          color: "#81D4FA"
        },
        {
          x1: -svgWidth,
          y1: y + height,
          x2: svgWidth * 2,
          y2: y + height,
          color: "#81D4FA"
        }
      ]
    };
  }, [getBaseSvgDimensions]);

  const getTableToolGuidelines = useCallback((x: number, y: number, width: number, height: number): GuideLines => {
    const { width: svgWidth, height: svgHeight } = getBaseSvgDimensions();
    const centerX = x;
    const centerY = y;

    return {
      centerLine: null,
      verticalLines: [
        // Merkez çizgileri (kırmızı)
        {
          x1: centerX,
          y1: -svgHeight,
          x2: centerX,
          y2: svgHeight,
          color: "#FF3D00"
        },
        {
          x1: -svgWidth,
          y1: centerY,
          x2: svgWidth,
          y2: centerY,
          color: "#FF3D00"
        },
        // Kenar çizgileri (mavi)
        {
          x1: x - (width / 2),
          y1: -svgHeight,
          x2: x - (width / 2),
          y2: svgHeight,
          color: "#81D4FA"
        },
        {
          x1: x + (width / 2),
          y1: -svgHeight,
          x2: x + (width / 2),
          y2: svgHeight,
          color: "#81D4FA"
        },
        {
          x1: -svgWidth,
          y1: y - (height / 2),
          x2: svgWidth,
          y2: y - (height / 2),
          color: "#81D4FA"
        },
        {
          x1: -svgWidth,
          y1: y + (height / 2),
          x2: svgWidth,
          y2: y + (height / 2),
          color: "#81D4FA"
        }
      ]
    };
  }, [getBaseSvgDimensions]);

  const updateGuidelines = useCallback((current: Point, seats: Point[] = []): GuideLines => {
    if (selectedTool === 'rectangularArea' || selectedTool === 'ellipticArea') {
      if (isDragging && startPoint) {
        const x = dragOffset.dx < 0 ? startPoint.x + dragOffset.dx : startPoint.x;
        const y = dragOffset.dy < 0 ? startPoint.y + dragOffset.dy : startPoint.y;
        const width = Math.abs(dragOffset.dx);
        const height = Math.abs(dragOffset.dy);
        return getAreaToolGuidelines(x, y, width, height);
      }
    } else if (selectedTool === 'roundTable') {
      if (isDragging && startPoint) {
        const x = dragOffset.dx < 0 ? startPoint.x + dragOffset.dx : startPoint.x;
        const y = dragOffset.dy < 0 ? startPoint.y + dragOffset.dy : startPoint.y;
        const width = Math.abs(dragOffset.dx);
        const height = Math.abs(dragOffset.dy);
        return getTableToolGuidelines(x, y, width, height);
      }
    }

    // Row tool için mevcut guidelines
    return getRowToolGuidelines(current, seats);
  }, [selectedTool, isDragging, startPoint, dragOffset, getAreaToolGuidelines, getRowToolGuidelines, getTableToolGuidelines]);

  return {
    updateGuidelines,
    getAreaToolGuidelines,
    getTableToolGuidelines,
    getMovingSeatGroupGuidelines  // Ekledik
  };
};