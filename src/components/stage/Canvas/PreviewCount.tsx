// Original source path: src/components/stage/Canvas/PreviewCount.tsx
interface PreviewCountProps {
  count: number;
  position: { x: number; y: number };
}

export function PreviewCount({ count, position }: PreviewCountProps) {
  if (count <= 1) return null;

  return (
    <g transform={`translate(${position.x}, ${position.y})`}>
      <rect
        x={-15}
        y={-12}
        width={30}
        height={24}
        rx={4}
        fill="black"
        fillOpacity={0.7}
      />
      <text
        x={0}
        y={0}
        textAnchor="middle"
        dominantBaseline="middle"
        fill="white"
        fontSize={12}
        fontWeight="bold"
        className="select-none pointer-events-none"
      >
        {count}
      </text>
    </g>
  );
}