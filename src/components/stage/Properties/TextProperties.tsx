// Original source path: src/components/stage/Properties/TextProperties.tsx
'use client';

import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store';
import { updateObject } from '@/store/slices/stageSlice';
import { NumberInput } from '@/components/ui/NumberInput';
import { ColorPicker } from '@/components/ui/ColorPicker';
import { ToggleButtonGroup, ToggleButton } from '@/components/ui/ToggleButton';
import { Slider } from '@/components/ui/Slider';
import { Input } from '@/components/ui/Input';
import { Divider } from '@/components/ui/Divider';
import { Bold, Italic } from 'lucide-react';

interface TextPropertiesProps {
  id: string;
}

export function TextProperties({ id }: TextPropertiesProps) {
  const dispatch = useDispatch();
  const object = useSelector((state: RootState) =>
    state.stage.objects.find(obj => obj.id === id)
  );

  const handlePropertyChange = useCallback((key: string, value: any) => {
    if (!object || object.type !== 'text') return null;
    dispatch(updateObject({
      ...object,
      properties: {
        ...object.properties,
        [key]: value
      }
    }));
  }, [dispatch, object]);

  if (!object || object.type !== 'text') return null;

  const {
    text,
    fontSize,
    fontColor,
    fontWeight,
    fontStyle,
    letterSpacing,
    rotate
  } = object.properties;

  return (
    <div className="space-y-6">
      <div>
        <h4 className="font-semibold mb-4 text-text">Text</h4>
        <Input
          value={text}
          onChange={(e) => handlePropertyChange('text', e.target.value)}
          placeholder="Enter text"
        />
      </div>

      <Divider />

      <div>
        <h4 className="font-semibold mb-4 text-text">Font</h4>
        <div className="space-y-4">
          <NumberInput
            label="Size"
            value={fontSize}
            onChange={(value) => handlePropertyChange('fontSize', value)}
            min={1}
            max={144}
          />

          <ColorPicker
            id={id}
            label="Color"
            value={fontColor}
            onChange={(value) => handlePropertyChange('fontColor', value)}
          />

          <div className="flex items-center justify-between gap-2">
            <label className="text-sm font-medium text-text">Style</label>
            <ToggleButtonGroup size="sm" className="gap-2">
              <ToggleButton
                pressed={fontWeight === 'bold'}
                onPressedChange={(pressed) =>
                  handlePropertyChange('fontWeight', pressed ? 'bold' : 'normal')
                }
              >
                <Bold className="h-4 w-4" />
              </ToggleButton>

              <ToggleButton
                pressed={fontStyle === 'italic'}
                onPressedChange={(pressed) =>
                  handlePropertyChange('fontStyle', pressed ? 'italic' : 'normal')
                }
              >
                <Italic className="h-4 w-4" />
              </ToggleButton>
            </ToggleButtonGroup>
          </div>
        </div>
      </div>

      <Divider />

      <div>
        <h4 className="font-semibold mb-4 text-text">Layout</h4>
        <div className="space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between">
              <label className="text-sm font-medium text-text">Letter Spacing</label>
              <span className="text-sm text-text">{object.properties.letterSpacing || 0}</span>
            </div>
            <Slider
              value={[object.properties.letterSpacing || 0]}
              onValueChange={(value) => handlePropertyChange('letterSpacing', value[0])}
              min={-10}
              max={100}
              step={0.5}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-text/60">
              <span>-10</span>
              <span>50</span>
              <span>100</span>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between">
              <label className="text-sm font-medium text-text">Rotation</label>
              <span className="text-sm text-text">{object.properties.rotate || 0}°</span>
            </div>
            <Slider
              value={[object.properties.rotate || 0]}
              onValueChange={(value) => handlePropertyChange('rotate', value[0])}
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
      </div>
    </div>
  );
}