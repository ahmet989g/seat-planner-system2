// Original source path: src/components/stage/Properties/AreaProperties.tsx
'use client';

import { useCallback, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store';
import { updateObject } from '@/store/slices/stageSlice';
import { NumberInput } from '@/components/ui/NumberInput';
import { Select } from '@/components/ui/Select';
import { CategorySelector } from './CategorySelector';
import { LabelInput } from './LabelInput';
import { Divider } from '@/components/ui/Divider';
import { Slider } from '@/components/ui/Slider';
import { ToggleButton } from '@/components/ui/ToggleButton';
import { Eye, EyeOff } from 'lucide-react';
import { Input } from '@/components/ui/Input';
import { ColorPicker } from '@/components/ui/ColorPicker';

interface AreaPropertiesProps {
  id: string;
}

export function AreaProperties({ id }: AreaPropertiesProps) {
  const dispatch = useDispatch();
  const object = useSelector((state: RootState) =>
    state.stage.objects.find(obj => obj.id === id)
  );

  // Tüm kategori listesini alalım
  const allCategories = useSelector((state: RootState) => state.toolProperties.categories);

  const handlePropertyChange = useCallback((key: string, value: any) => {
    if (!object || object.type !== 'area') return null;
    dispatch(updateObject({
      ...object,
      properties: {
        ...object.properties,
        [key]: value
      }
    }));
  }, [dispatch, object]);

  const handleCategoryLimitChange = (categoryId: string, limit: number) => {
    const currentLimits = [...object.properties.categoryLimits];
    const existingLimitIndex = currentLimits.findIndex(item => item.categoryId === categoryId);

    if (existingLimitIndex !== -1) {
      currentLimits[existingLimitIndex] = { categoryId, limit };
    } else {
      currentLimits.push({ categoryId, limit });
    }

    handlePropertyChange('categoryLimits', currentLimits);
  };

  if (!object || object.type !== 'area') return null;

  const {
    shape,
    width,
    height,
    rotation,
    cornerRadius,
    backgroundColor = '#B0BEC5',
    textColor = '#000000',
    categories,
    label,
    displayedLabel,
    isLabelVisible,
    fontSize,
    labelPositionX,
    labelPositionY,
    capacityType,
    capacity,
    hasCapacityLimits,
    categoryLimits
  } = object.properties;

  return (
    <div className="space-y-6">
      <div>
        <h4 className="font-semibold mb-4 text-text">
          {shape === 'rectangular' ? 'Rectangular' : 'Elliptic'} Area
        </h4>
        <CategorySelector
          selectedCategories={categories}
          onChange={(value) => handlePropertyChange('categories', value)}
        />
      </div>

      <Divider />

      <div>
        <h4 className="font-semibold mb-4 text-text">Shape</h4>
        <div className="space-y-4">
          <NumberInput
            label="Width"
            value={width}
            onChange={(value) => handlePropertyChange('width', value)}
            min={1}
          />

          <NumberInput
            label="Height"
            value={height}
            onChange={(value) => handlePropertyChange('height', value)}
            min={1}
          />

          <div className="space-y-2">
            <div className="flex justify-between">
              <label className="text-sm font-medium text-text">Rotation</label>
              <span className="text-sm text-text">{object.properties.rotation || 0}</span>
            </div>
            <Slider
              value={[object.properties.rotation || 0]}
              onValueChange={(value) => handlePropertyChange('rotation', value[0])}
              min={-180}
              max={180}
              step={5}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-text/60">
              <span>-180</span>
              <span>0</span>
              <span>180</span>
            </div>
          </div>

          {shape === 'rectangular' && (
            <div className="space-y-2">
              <div className="flex justify-between">
                <label className="text-sm font-medium text-text">Corner Radius</label>
                <span className="text-sm text-text">{object.properties.cornerRadius || 0}</span>
              </div>
              <Slider
                value={[object.properties.cornerRadius || 0]}
                onValueChange={(value) => handlePropertyChange('cornerRadius', value[0])}
                min={0}
                max={200}
                step={2}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-text/60">
                <span>0</span>
                <span>100</span>
                <span>200</span>
              </div>
            </div>
          )}

          <div className="relative">
            <ColorPicker
              id={id}
              label="Background Color"
              value={backgroundColor}
              onChange={(value) => handlePropertyChange('backgroundColor', value)}
            />
          </div>
        </div>
      </div>

      <Divider />

      <div>
        <h4 className="font-semibold mb-4 text-text">Label</h4>
        <div className="space-y-4">

          <div>
            <h4 className="font-semibold mb-4 text-text">Area Label</h4>
            <Input
              value={label}
              onChange={(e) => handlePropertyChange('label', e.target.value)}
              placeholder="Enter Label"
            />
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-text">Displayed Label</h4>
            <Input
              value={displayedLabel}
              onChange={(e) => handlePropertyChange('displayedLabel', e.target.value)}
              placeholder="Enter Displayed Label"
            />
          </div>

          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-text">Visible</label>
            <ToggleButton
              pressed={isLabelVisible}
              onPressedChange={(value) => handlePropertyChange('isLabelVisible', value)}
              size="sm"
            >
              {isLabelVisible ? (
                <Eye className="h-4 w-4" />
              ) : (
                <EyeOff className="h-4 w-4" />
              )}
            </ToggleButton>
          </div>

          <NumberInput
            label="Font Size"
            value={fontSize}
            onChange={(value) => handlePropertyChange('fontSize', value)}
            min={8}
            max={72}
          />

          <div className='relative'>
            <ColorPicker
              id={id + "text"}
              label="Text Color"
              value={textColor}
              onChange={(value) => handlePropertyChange('textColor', value)}
            />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between">
              <label className="text-sm font-medium text-text">Position X</label>
              <span className="text-sm text-text">{object.properties.labelPositionX || 0}</span>
            </div>
            <Slider
              value={[object.properties.labelPositionX || 0]}
              onValueChange={(value) => handlePropertyChange('labelPositionX', value[0])}
              min={-100}
              max={100}
              step={1}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-text/60">
              <span>-100</span>
              <span>0</span>
              <span>100</span>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between">
              <label className="text-sm font-medium text-text">Position Y</label>
              <span className="teYt-sm text-text">{object.properties.labelPositionY || 0}</span>
            </div>
            <Slider
              value={[object.properties.labelPositionY || 0]}
              onValueChange={(value) => handlePropertyChange('labelPositionY', value[0])}
              min={-100}
              max={100}
              step={1}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-text/60">
              <span>-100</span>
              <span>0</span>
              <span>100</span>
            </div>
          </div>
        </div>
      </div>

      <Divider />

      <div>
        <h4 className="font-semibold mb-4 text-text">Capacity</h4>
        <div className="space-y-4">
          <Select
            label="Type"
            value={capacityType}
            onChange={(value) => handlePropertyChange('capacityType', value)}
            options={[
              { value: 'General Admission', label: 'General Admission' },
              { value: 'Reserved Seating', label: 'Reserved Seating' },
            ]}
          />

          <NumberInput
            label="Capacity"
            value={capacity}
            onChange={(value) => handlePropertyChange('capacity', value)}
            min={0}
          />

          {/* Kategori Limitleri */}
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="hasCapacityLimits"
              checked={object.properties.hasCapacityLimits}
              onChange={(e) => handlePropertyChange('hasCapacityLimits', e.target.checked)}
              className="h-4 w-4 rounded border-gray-300"
            />
            <label htmlFor="hasCapacityLimits" className="text-sm font-medium">
              Set Category Limits
            </label>
          </div>

          {object.properties.hasCapacityLimits && object.properties.categories.length > 0 && (
            <div className="space-y-2 mt-2">
              {/* Sadece seçili kategoriler için limit göster */}
              {object.properties.categories.map(categoryId => {

                // Her kategori için detaylı bilgiler
                const categoryDetail = allCategories.find(c => c.id === categoryId);

                const limitObj = object.properties.categoryLimits.find(cl => cl.categoryId === categoryId);

                if (!categoryDetail) return null;

                return (
                  <div key={categoryId} className="flex items-center justify-between">
                    <div className="flex gap-4">
                      <div
                        className="w-4 h-4 rounded-full flex-shrink-0"
                        style={{ backgroundColor: categoryDetail?.color }}
                      />
                      <span className="text-sm flex-1">{categoryDetail?.name || categoryId}</span>
                    </div>
                    <div className="flex-shrink-0">
                      <NumberInput
                        value={limitObj?.limit || 0}
                        onChange={(value) => handleCategoryLimitChange(categoryId, value)}
                        min={0}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
          {object.properties.hasCapacityLimits}
        </div>
      </div>
    </div>
  );
}