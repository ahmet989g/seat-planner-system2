// Original source path: /src/hooks/useToolSelection.ts
import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setSelectedTool } from '@/store/slices/toolSlice';
import type { RootState } from '@/store';

export function useToolSelection() {
  const dispatch = useDispatch();
  const selectedTool = useSelector((state: RootState) => state.tool.selectedTool);

  const selectTool = useCallback((toolId: string) => {
    dispatch(setSelectedTool(toolId));
  }, [dispatch]);

  return {
    selectedTool,
    selectTool
  };
}