// Original source path: src/components/stage/Properties/index.tsx
'use client';

import { useSelector } from 'react-redux';
import { RootState } from '@/store';
import { SeatGroupProperties } from './SeatGroupProperties';
import { AreaProperties } from './AreaProperties';
import { TextProperties } from './TextProperties';
import { NoSelection } from './NoSelection';
import { ToolProperties } from './ToolProperties';
import { TableProperties } from './TableProperties';
import { SingleSeatProperties } from './SingleSeatProperties';

export function Properties() {
  const selectedTool = useSelector((state: RootState) => state.tool.selectedTool);
  const selectedSeat = useSelector((state: RootState) => state.seatSelectionEditor.selectedSeatInfo);
  const selectedObjectIds = useSelector((state: RootState) => state.stage.selectedObjectIds);
  const selectedObject = useSelector((state: RootState) => {
    if (selectedObjectIds.length === 0) return null;
    return state.stage.objects.find(obj => obj.id === selectedObjectIds[0]);
  });

  const renderProperties = () => {
    // Eğer seçili nesne varsa
    if (selectedObject) {
      switch (selectedObject.type) {
        case 'seatGroup':
          return <SeatGroupProperties id={selectedObject.id} />;
        case 'area':
          return <AreaProperties id={selectedObject.id} />;
        case 'text':
          return <TextProperties id={selectedObject.id} />;
        case 'table':
          return <TableProperties id={selectedObject.id} />;
        default:
          return null;
      }
    }

    // Eğer seçili araç varsa
    if (selectedTool) {
      return <ToolProperties tool={selectedTool} />;
    }

    if (selectedTool === 'selectSeats' && selectedSeat) {
      return <SingleSeatProperties />;
    }

    // Hiçbir şey seçili değilse
    return <NoSelection />;
  };

  return (
    <div className="w-80 bg-gray-100 border-l border-gray-200 overflow-y-auto">
      <div className="p-4">
        {renderProperties()}
      </div>
    </div>
  );
}