// Original source path: src/components/stage/Canvas/GridBackground.tsx
'use client';

interface GridBackgroundProps {
  scale: number;
}

export function GridBackground({ scale }: GridBackgroundProps) {
  const gridSize = 20;
  const opacity = Math.min(scale * 0.5, 0.15);

  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ opacity }}
    >
      <defs>
        <pattern
          id="grid"
          width={gridSize}
          height={gridSize}
          patternUnits="userSpaceOnUse"
        >
          <path
            d={`M ${gridSize} 0 L 0 0 0 ${gridSize}`}
            fill="none"
            stroke="rgb(0 0 0 / 0.3)"
            strokeWidth="1"
          />
        </pattern>
      </defs>

      <rect width="100%" height="100%" fill="url(#grid)" />
    </svg>
  );
}