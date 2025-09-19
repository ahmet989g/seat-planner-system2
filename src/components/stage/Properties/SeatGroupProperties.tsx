// Original source path: src/components/stage/Properties/SeatGroupProperties.tsx
'use client';

import { useCallback, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store';
import { updateObject } from '@/store/slices/stageSlice';
import { NumberInput } from '@/components/ui/NumberInput';
import { Select } from '@/components/ui/Select';
import { CategorySelector } from './CategorySelector';
import { Divider } from '@/components/ui/Divider';
import { LabelInput } from './LabelInput';
import { PositionControl } from './PositionControl';
import { DirectionToggle } from './DirectionToggle';
import { Slider } from '@/components/ui/Slider';
import { SeatLabelingOption } from '@/types/stage';
import { getSeatLabel } from '@/lib/seatLabeling';

interface SeatGroupPropertiesProps {
  id: string;
}

export function SeatGroupProperties({ id }: SeatGroupPropertiesProps) {
  const seatLabelingOptions: SeatLabelingOption[] = [
    { id: 0, value: 'none', label: 'None' },
    { id: 1, value: 'sequential', label: '1, 2, 3, ...' },
    { id: 2, value: 'odd', label: '1, 3, 5, ...' },
    { id: 3, value: 'even', label: '2, 4, 6, ...' },
    { id: 4, value: 'middleOut', label: '1, 3, 5, ..., 6, 4, 2' },
    { id: 5, value: 'middleOutReverse', label: '..., 5, 3, 1, 2, 4, 6, ...' },
    { id: 6, value: 'alphabetUpper', label: 'A, B, C, ...' },
    { id: 7, value: 'alphabetLower', label: 'a, b, c, ...' },
  ];

  const dispatch = useDispatch();
  const object = useSelector((state: RootState) =>
    state.stage.objects.find(obj => obj.id === id)
  );
  const [selectedLabelingType, setSelectedLabelingType] = useState('none');
  const [startAtValue, setStartAtValue] = useState(1);
  const [isReversed, setIsReversed] = useState(false);

  const handlePropertyChange = useCallback((key: string, value: any) => {
    if (!object || object.type !== 'seatGroup') return;

    dispatch(updateObject({
      ...object,
      properties: {
        ...object.properties,
        [key]: value
      }
    }));
  }, [dispatch, object]);

  // Label'ları güncelle
  const updateSeatsLabels = useCallback((labelType: string, startAt: number, reversed: boolean) => {
    if (!object || object.type !== 'seatGroup') return;

    const updatedSeats = object.properties.seats.map((seat, index) => ({
      ...seat,
      label: getSeatLabel(
        index,
        object.properties.seats.length,
        labelType,
        startAt,
        reversed
      )
    }));

    dispatch(updateObject({
      ...object,
      properties: {
        ...object.properties,
        seats: updatedSeats
      }
    }));
  }, [object, dispatch]);

  if (!object || object.type !== 'seatGroup') return null;

  return (
    <div className="space-y-6">
      <div>
        <h4 className="font-semibold mb-2">Properties</h4>
        <CategorySelector
          selectedCategories={object.properties.categories || []}
          onChange={cats => handlePropertyChange('categories', cats)}
        />
      </div>

      <Divider />

      <div>
        <h4 className="font-semibold mb-2">Row Settings</h4>
        <div className="space-y-4">
          <NumberInput
            label="Seat spacing"
            value={object.properties.seatSpacing || 0}
            onChange={value => handlePropertyChange('seatSpacing', value)}
            min={0}
            max={100}
          />
          <div className="space-y-2">
            <div className="flex justify-between">
              <label className="text-sm font-medium text-text">Curve</label>
              <span className="text-sm text-text">{object.properties.curve || 0}°</span>
            </div>
            <Slider
              value={[object.properties.curve || 0]}
              onValueChange={(value) => handlePropertyChange('curve', value[0])}
              min={-100}
              max={100}
              step={5}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-text/60">
              <span>-100°</span>
              <span>0°</span>
              <span>100°</span>
            </div>
          </div>
        </div>
      </div>

      <Divider />

      <div>
        <h4 className="font-semibold mb-2">Labels</h4>
        <div className="space-y-4">
          <LabelInput
            label="Section Label"
            value={object.properties.sectionLabel || ''}
            onChange={value => handlePropertyChange('sectionLabel', value)}
          />

          <LabelInput
            label="Row Label"
            value={object.properties.rowLabel || ''}
            onChange={value => handlePropertyChange('rowLabel', value)}
          />

          <PositionControl
            value={object.properties.rowLabelPosition || ''}
            onChange={value => handlePropertyChange('rowLabelPosition', value)}
          />
        </div>
      </div>

      <Divider />

      <div>
        <h4 className="font-semibold mb-2">Seat Numbering</h4>
        <div className="space-y-4">
          <Select
            label="Numbering Style"
            value={selectedLabelingType}
            onChange={(value) => {
              setSelectedLabelingType(value);
              updateSeatsLabels(value, startAtValue, isReversed);
            }}
            options={seatLabelingOptions}
          />

          <NumberInput
            label="Start at"
            value={startAtValue}
            onChange={(value) => {
              setStartAtValue(value);
              updateSeatsLabels(selectedLabelingType, value, isReversed);
            }}
            min={1}
          />

          <DirectionToggle
            value={isReversed}
            onChange={(value) => {
              setIsReversed(value);
              updateSeatsLabels(selectedLabelingType, startAtValue, value);
            }}
          />

          <Select
            label="Seat Style"
            value={object.properties.seatDisplayType || 'Seat'}
            onChange={value => handlePropertyChange('seatDisplayType', value)}
            options={[
              { value: 'Seat', label: 'Standard Seat' },
              { value: 'Chair', label: 'Chair' },
              { value: 'Stool', label: 'Stool' },
              { value: 'Bench', label: 'Bench' }
            ]}
          />
        </div>
      </div>
    </div>
  );
}