// Original source path: src/components/stage/StageEditor/StatusBar.tsx
'use client';

import { useSelector } from 'react-redux';
import { RootState } from '@/store';
import { ShortcutInfo } from '@/types/stage';

interface ShortcutItemProps {
  shortcut: ShortcutInfo;
  isActive?: boolean;
}

const ShortcutItem = ({ shortcut, isActive }: ShortcutItemProps) => (
  <div className={`flex items-center gap-2 ${isActive ? 'text-primary' : 'text-gray-600'}`}>
    <kbd className={`px-2 py-1 rounded text-xs ${isActive
      ? 'bg-primary border-primary text-white'
      : 'bg-gray-100 text-gray-600'
      }`}>
      {shortcut.key}
    </kbd>
    <span className="text-sm">{shortcut.description}</span>
  </div>
);

export function StatusBar() {
  const selectedTool = useSelector((state: RootState) => state.tool.selectedTool);
  const { isShiftPressed, isAltPressed } = useSelector((state: RootState) => state.keyboard);

  const getToolShortcuts = (): ShortcutInfo[] => {
    switch (selectedTool) {
      case 'rowTool':
        return [
          { key: 'Shift', description: 'Snap to 15° angle' },
          { key: 'Alt + Shift', description: 'Disable snapping' },
        ];
      default:
        return [];
    }
  };

  const shortcuts = getToolShortcuts();

  const isShortcutActive = (key: string): boolean => {
    switch (key) {
      case 'Shift':
        return isShiftPressed && !isAltPressed; // Sadece Shift basılıysa
      case 'Alt + Shift':
        return isShiftPressed && isAltPressed; // Her ikisi de basılıysa
      case 'ESC':
        return false;
      default:
        return false;
    }
  };

  return (
    <div className="absolute bottom-0 left-0 right-0 h-8 bg-white border-t border-gray-200 px-4 flex items-center justify-between">
      <div className="flex items-center gap-6">
        {shortcuts.map((shortcut, index) => (
          <ShortcutItem
            key={index}
            shortcut={shortcut}
            isActive={isShortcutActive(shortcut.key)}
          />
        ))}
      </div>
      <div className="flex items-center gap-4">
        <span className="text-sm text-gray-600">
          Seçili araç: {selectedTool}
        </span>
      </div>
    </div>
  );
}