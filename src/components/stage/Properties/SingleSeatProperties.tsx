// src/components/stage/Properties/SingleSeatProperties.tsx
import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store';
import { updateObject } from '@/store/slices/stageSlice';
import { Input } from '@/components/ui/Input';
import { CategorySelector } from './CategorySelector';

export function SingleSeatProperties() {
  const dispatch = useDispatch();
  const selectedSeat = useSelector((state: RootState) => state.seatSelectionEditor.selectedSeatInfo);
  const seatGroup = useSelector((state: RootState) =>
    selectedSeat
      ? state.stage.objects.find(obj => obj.id === selectedSeat.groupId)
      : null
  );

  const handleLabelChange = useCallback((newLabel: string) => {
    if (!selectedSeat || !seatGroup || seatGroup.type !== 'seatGroup') return;

    const updatedSeats = [...seatGroup.properties.seats];
    updatedSeats[selectedSeat.seatIndex] = {
      ...updatedSeats[selectedSeat.seatIndex],
      label: newLabel
    };

    dispatch(updateObject({
      ...seatGroup,
      properties: {
        ...seatGroup.properties,
        seats: updatedSeats
      }
    }));
  }, [dispatch, selectedSeat, seatGroup]);

  if (!selectedSeat || !seatGroup || seatGroup.type !== 'seatGroup') return null;

  const seat = seatGroup.properties.seats[selectedSeat.seatIndex];

  return (
    <div className="space-y-6">
      <h4 className="font-semibold mb-2">Seat Properties</h4>

      <div>
        <Input
          value={seat.label || ''}
          onChange={(e) => handleLabelChange(e.target.value)}
          placeholder="Seat label"
        />
      </div>

      <div>
        <CategorySelector
          selectedCategories={[]}  // Şu an için boş
          onChange={() => { }}      // Şu an için boş
        />
      </div>

      {/* İhtiyaca göre daha fazla özellik eklenebilir */}
    </div>
  );
}