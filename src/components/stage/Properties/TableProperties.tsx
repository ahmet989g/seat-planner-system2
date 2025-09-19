// src/components/stage/Properties/TableProperties.tsx

import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store';
import { updateObject } from '@/store/slices/stageSlice';
import { NumberInput } from '@/components/ui/NumberInput';
import { CategorySelector } from './CategorySelector';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Divider } from '@/components/ui/Divider';
import { ToggleButton } from '@/components/ui/ToggleButton';
import { Select } from '@/components/ui/Select';
import { Eye, EyeOff } from 'lucide-react';
import { DirectionToggle } from './DirectionToggle';
import { calculateTableSeats } from '@/lib/tableUtils';
import { Slider } from '@/components/ui/Slider';

interface TablePropertiesProps {
  id: string;
}

export function TableProperties({ id }: TablePropertiesProps) {
  const dispatch = useDispatch();
  const object = useSelector((state: RootState) =>
    state.stage.objects.find(obj => obj.id === id)
  );

  const handlePropertyChange = useCallback((key: string, value: any) => {
    if (!object || object.type !== 'table') return;

    // Yeni properties
    const newProperties = {
      ...object.properties,
      [key]: value
    };

    // Eğer koltuk düzenini etkileyen bir özellik değiştiyse, koltukları yeniden hesapla
    if ([
      'chairs',
      'openSpaces',
      'radius',
      'rotation',
      'seatLabeling',
      'startAt',
      'direction'
    ].includes(key)) {
      newProperties.seats = calculateTableSeats(
        object.properties.x,
        object.properties.y,
        key === 'chairs' ? value : object.properties.chairs,
        key === 'openSpaces' ? value : object.properties.openSpaces,
        key === 'radius' ? value : object.properties.radius,
        key === 'rotation' ? value : object.properties.rotation,
        key === 'seatLabeling' ? value : object.properties.seatLabeling,
        key === 'startAt' ? value : object.properties.startAt,
        key === 'direction' ? value : object.properties.direction
      );
    }

    dispatch(updateObject({
      ...object,
      properties: newProperties
    }));
  }, [dispatch, object]);

  if (!object || object.type !== 'table') return null;

  const {
    categories,
    chairs = 6,
    openSpaces = 0,
    autoRadius = true,
    radius = 32,
    rotation = 0,
    sectionLabel = '',
    label = '',
    displayedLabel = '',
    isLabelVisible = true,
    seatLabeling = 'sequential',
    startAt = 1,
    direction = false,
    displayedType = 'Seat'
  } = object.properties;

  return (
    <div className="space-y-6">
      <div>
        <h4 className="font-semibold mb-2">Category</h4>
        <CategorySelector
          selectedCategories={categories || []}
          onChange={cats => handlePropertyChange('categories', cats)}
        />
      </div>

      <Divider />

      <div>
        <h4 className="font-semibold mb-2">Round Table</h4>
        <div className="space-y-4">
          <NumberInput
            label="Chairs"
            value={chairs}
            onChange={value => handlePropertyChange('chairs', value)}
            min={1}
            max={24}
          />

          <NumberInput
            label="Open spaces"
            value={openSpaces}
            onChange={value => handlePropertyChange('openSpaces', value)}
            min={0}
            max={12}
          />

          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Automatic radius</span>
            <ToggleButton
              pressed={autoRadius}
              onPressedChange={value => handlePropertyChange('autoRadius', value)}
            />
          </div>

          {!autoRadius && (
            <div className="space-y-2">
              <div className="flex justify-between">
                <label className="text-sm font-medium text-text">Radius</label>
                <span className="text-sm text-text">{radius || 0}</span>
              </div>
              <Slider
                value={[radius || 0]}
                onValueChange={(value) => handlePropertyChange('radius', value[0])}
                min={0}
                max={500}
                step={5}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-text/60">
                <span>0</span>
                <span>250</span>
                <span>500</span>
              </div>
            </div>
          )}
        </div>
      </div>

      <Divider />

      <div>
        <h4 className="font-semibold mb-2">Shape</h4>
        <div className="space-y-2">
          <div className="flex justify-between">
            <label className="text-sm font-medium text-text">Rotation</label>
            <span className="text-sm text-text">{rotation || 0}°</span>
          </div>
          <Slider
            value={[rotation || 0]}
            onValueChange={(value) => handlePropertyChange('rotation', value[0])}
            min={-180}
            max={180}
            step={5}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-text/60">
            <span>-180°</span>
            <span>0°</span>
            <span>180°</span>
          </div>
        </div>
      </div>

      <Divider />

      <div>
        <h4 className="font-semibold mb-2">Section labeling</h4>
        <Input
          value={sectionLabel}
          onChange={(e) => handlePropertyChange('sectionLabel', e.target.value)}
          placeholder="Section label"
        />
      </div>

      <Divider />

      <div>
        <h4 className="font-semibold mb-2">Table labeling</h4>
        <div className="space-y-4">
          <Input
            value={label}
            onChange={(e) => handlePropertyChange('label', e.target.value)}
            placeholder="Label"
          />

          <div className="flex items-center gap-2">
            <Input
              value={displayedLabel}
              onChange={(e) => handlePropertyChange('displayedLabel', e.target.value)}
              placeholder="Displayed label"
            />
            <Button variant="outline" size="sm">Set</Button>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Visible</span>
            <ToggleButton
              pressed={isLabelVisible}
              onPressedChange={value => handlePropertyChange('isLabelVisible', value)}
            >
              {isLabelVisible ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
            </ToggleButton>
          </div>
        </div>
      </div>

      <Divider />

      <div>
        <div className="flex justify-between items-center mb-4">
          <h4 className="font-semibold">Seat labeling</h4>
          <Button variant="outline" size="sm">Clear</Button>
        </div>

        <div className="space-y-4">
          <Select
            label="Labels"
            value={seatLabeling}
            onChange={value => handlePropertyChange('seatLabeling', value)}
            options={[
              { value: 'sequential', label: '1, 2, 3, ...' },
              { value: 'even', label: '2, 4, 6, ...' },
              { value: 'odd', label: '1, 3, 5, ...' },
            ]}
          />

          <NumberInput
            label="Start at"
            value={startAt}
            onChange={value => handlePropertyChange('startAt', value)}
            min={1}
          />

          <DirectionToggle
            value={direction}
            onChange={value => handlePropertyChange('direction', value)}
          />

          <Select
            label="Displayed type"
            value={displayedType}
            onChange={value => handlePropertyChange('displayedType', value)}
            options={[
              { value: 'Seat', label: 'Seat' },
              { value: 'Chair', label: 'Chair' },
              { value: 'Stool', label: 'Stool' },
            ]}
          />
        </div>
      </div>
    </div>
  );
}