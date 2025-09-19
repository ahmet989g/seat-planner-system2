// src/components/stage/StageEditor/TopPanel.tsx
'use client';

import { useState } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '@/store';
import { IconButton } from '@/components/ui/IconButton';
import { useStageOperations } from '@/hooks/useStageOperations';
import { SavePlanModal } from '../SavePlanModal';
import {
  Undo,
  Redo,
  FlipVertical,
  FlipHorizontal,
  Copy,
  Clipboard,
  Trash2,
  Save,
  Files
} from 'lucide-react';

interface TopPanelProps {
  editingPlanId?: string | null;
}

export function TopPanel({ editingPlanId }: TopPanelProps) {
  const [isSaveModalOpen, setIsSaveModalOpen] = useState(false);
  const selectedTool = useSelector((state: RootState) => state.tool.selectedTool);
  const { handleDelete, handleDuplicate, handleCopy, handlePaste } = useStageOperations();

  const isSelectToolActive = selectedTool === 'selectTool';

  return (
    <>
      <div className="h-14 bg-white border-b border-primary/10 px-4 flex items-center justify-between">
        <h1 className="text-lg font-semibold text-text">Stage Planner</h1>

        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <IconButton
              variant="ghost"
              size="sm"
              title="Undo (Ctrl+Z)"
            >
              <Undo className="h-4 w-4" />
            </IconButton>

            <IconButton
              variant="ghost"
              size="sm"
              title="Redo (Ctrl+Shift+Z)"
              disabled
            >
              <Redo className="h-4 w-4" />
            </IconButton>
          </div>

          <div className="flex items-center gap-2">
            <IconButton
              variant="ghost"
              size="sm"
              title="Flip vertically"
              disabled={!isSelectToolActive}
            >
              <FlipVertical className="h-4 w-4" />
            </IconButton>

            <IconButton
              variant="ghost"
              size="sm"
              title="Flip horizontally"
              disabled={!isSelectToolActive}
            >
              <FlipHorizontal className="h-4 w-4" />
            </IconButton>
          </div>

          <div className="flex items-center gap-2">
            <IconButton
              variant="ghost"
              size="sm"
              title="Duplicate (Ctrl+J)"
              disabled={!isSelectToolActive}
              onClick={handleDuplicate}
            >
              <Files className="h-4 w-4" />
            </IconButton>

            <IconButton
              variant="ghost"
              size="sm"
              title="Copy (Ctrl+C)"
              disabled={!isSelectToolActive}
              onClick={handleCopy}
            >
              <Copy className="h-4 w-4" />
            </IconButton>

            <IconButton
              variant="ghost"
              size="sm"
              title="Paste (Ctrl+V)"
              disabled={!isSelectToolActive}
              onClick={handlePaste}
            >
              <Clipboard className="h-4 w-4" />
            </IconButton>

            <IconButton
              variant="ghost"
              size="sm"
              title="Delete"
              disabled={!isSelectToolActive}
              onClick={handleDelete}
            >
              <Trash2 className="h-4 w-4" />
            </IconButton>
          </div>

          <IconButton
            variant="ghost"
            size="sm"
            title="Save"
            onClick={() => setIsSaveModalOpen(true)}
          >
            <Save className="h-4 w-4" />
          </IconButton>
        </div>
      </div>

      <SavePlanModal
        open={isSaveModalOpen}
        onClose={() => setIsSaveModalOpen(false)}
        editingPlanId={editingPlanId}
      />
    </>
  );
}