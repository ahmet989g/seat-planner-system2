// Original source path: src/components/stage/Canvas/GuideLines.tsx
'use client';

interface GuideLine {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color?: string;
}

interface GuideLinesProps {
  centerLine: GuideLine | null;
  verticalLines?: GuideLine[];
}

export function GuideLines({
  centerLine = null,
  verticalLines = []
}: GuideLinesProps) {
  return (
    <g className="pointer-events-none">
      {/* Merkez çizgi */}
      {centerLine && (
        <line
          x1={centerLine.x1}
          y1={centerLine.y1}
          x2={centerLine.x2}
          y2={centerLine.y2}
          stroke={centerLine.color || "red"}
          strokeWidth="1"
          strokeOpacity="0.5"
        />
      )}

      {/* Dikey çizgiler */}
      {verticalLines?.map((line, index) => (
        <line
          key={index}
          x1={line.x1}
          y1={line.y1}
          x2={line.x2}
          y2={line.y2}
          stroke={line.color || "blue"}
          strokeWidth="1"
          strokeOpacity="0.5"
        />
      ))}
    </g>
  );
}