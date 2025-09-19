// src/lib/tableUtils.ts

export const calculateTableSeats = (
  x: number,
  y: number,
  chairs: number,
  openSpaces: number,
  radius: number,
  rotation: number,
  seatLabeling: string,
  startAt: number,
  direction: boolean
) => {
  const totalPositions = chairs + openSpaces;
  const angleStep = (2 * Math.PI) / totalPositions;
  
  return Array.from({ length: chairs }).map((_, index) => {
    const actualIndex = direction ? chairs - 1 - index : index;
    const angle = (actualIndex * angleStep) + (rotation * Math.PI / 180);
    return {
      x: x + (radius + 20) * Math.cos(angle),
      y: y + (radius + 20) * Math.sin(angle),
      label: (index + startAt).toString()
    };
  });
};