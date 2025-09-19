// Original source path: src/components/stage/Properties/ToolProperties.tsx
'use client';

import { NumberInput } from '@/components/ui/NumberInput';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store';
import { setRowSpacing, setSeatSpacing } from '@/store/slices/toolPropertiesSlice';
import { CategorySelector } from './CategorySelector';

interface ToolPropertiesProps {
  tool: string;
}

export function ToolProperties({ tool }: ToolPropertiesProps) {
  const dispatch = useDispatch();
  const { rowSpacing, seatSpacing } = useSelector((state: RootState) => state.toolProperties);
  const selectedCategories = useSelector((state: RootState) => state.toolProperties.selectedCategories);

  const renderToolSpecificProperties = () => {
    switch (tool) {
      case 'rowTool':
      case 'rowWithSegments':
      case 'multipleRows':
        return (
          <>
            <h4 className="font-semibold mb-4 text-text">Row Settings</h4>
            <div className="space-y-4">
              <NumberInput
                label="Row Spacing"
                value={rowSpacing}
                onChange={(value) => dispatch(setRowSpacing(value))}
                min={0}
                max={100}
              />
              <NumberInput
                label="Seat Spacing"
                value={seatSpacing}
                onChange={(value) => dispatch(setSeatSpacing(value))}
                min={0}
                max={100}
              />
              <CategorySelector
                selectedCategories={selectedCategories}
                onChange={(categories) => dispatch({
                  type: 'toolProperties/setSelectedCategories',
                  payload: categories
                })}
              />
            </div>
          </>
        );

      case 'rectangularArea':
      case 'ellipticArea':
      case 'polygonalArea':
        return (
          <>
            <h4 className="font-semibold mb-4 text-text">Area Settings</h4>
            <CategorySelector
              selectedCategories={selectedCategories}
              onChange={(categories) => dispatch({
                type: 'toolProperties/setSelectedCategories',
                payload: categories
              })}
            />
          </>
        );

      case 'textTool':
        return (
          <>
            <h4 className="font-semibold mb-4 text-text">Text Settings</h4>
            <p className="text-sm text-gray-500">
              Click on the canvas to add text. Properties will be available after adding.
            </p>
          </>
        );

      case 'selectTool':
        return (
          <>
            <h4 className="font-semibold mb-4 text-text">Select Tool</h4>
            <p className="text-sm text-gray-500">
              Click on objects to select them. Hold Shift to select multiple objects.
            </p>
          </>
        );

      case 'handTool':
        return (
          <>
            <h4 className="font-semibold mb-4 text-text">Hand Tool</h4>
            <p className="text-sm text-gray-500">
              Click and drag to pan the canvas.
            </p>
          </>
        );

      default:
        return (
          <p className="text-sm text-gray-500">
            No properties available for this tool.
          </p>
        );
    }
  };

  return (
    <div className="p-4">
      {renderToolSpecificProperties()}
    </div>
  );
}