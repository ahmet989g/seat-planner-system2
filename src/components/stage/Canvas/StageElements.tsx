// Original source path: src/components/stage/Canvas/StageElements.tsx
'use client';

import { SvgObject } from '@/store/slices/stageSlice';
import { SeatGroup } from './Elements/SeatGroup';
import { Area } from './Elements/Area';
import { Text } from './Elements/Text';
import { Table } from './Elements/Table';

interface StageElementsProps {
  objects: SvgObject[];
  selectedIds: string[];
  dragOffset: { dx: number; dy: number };
}

export function StageElements({ objects, selectedIds, dragOffset }: StageElementsProps) {
  return (
    <>
      {objects.map((object) => {
        const isSelected = selectedIds.includes(object.id);

        switch (object.type) {
          case 'seatGroup':
            return (
              <SeatGroup
                key={object.id}
                object={object}
                isSelected={isSelected}
                dragOffset={dragOffset}
              />
            );

          case 'area':
            return (
              <Area
                key={object.id}
                object={object}
                isSelected={isSelected}
                dragOffset={dragOffset}
              />
            );

          case 'text':
            return (
              <Text
                key={object.id}
                object={object}
                isSelected={isSelected}
                dragOffset={dragOffset}
              />
            );
          case 'table':
            return (
              <Table
                key={object.id}
                object={object}
                isSelected={isSelected}
                dragOffset={dragOffset}
              />
            );

          default:
            return null;
        }
      })}
    </>
  );
}