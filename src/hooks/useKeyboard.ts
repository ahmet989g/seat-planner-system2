// Original source path: /src/hooks/useKeyboard.ts
"use client";

import { useEffect, useCallback } from 'react';
import { useDispatch } from 'react-redux';
import { 
  setShiftPressed, 
  setAltPressed, 
  setCtrlPressed 
} from '@/store/slices/keyboardSlice';

interface UseKeyboardProps {
  selectedTool: string;
  onDuplicate: () => void;
  onCopy: () => void;
  onPaste: () => void;
  onDelete: () => void;
  onSave: () => void;
  onCancel?: () => void;
}

export function useKeyboard({
  selectedTool,
  onDuplicate,
  onCopy,
  onPaste,
  onDelete,
  onSave,
  onCancel
}: UseKeyboardProps) {
  const dispatch = useDispatch();

  const handleKeyDown = useCallback((event: KeyboardEvent) => {
    switch (event.key) {
      case 'Shift':
        dispatch(setShiftPressed(true));
        break;
      case 'Alt':
        event.preventDefault(); // Tarayıcı menüsünün açılmasını engelle
        dispatch(setAltPressed(true));
        break;
      case 'Control':
        dispatch(setCtrlPressed(true));
        break;
      case 'Escape':
        onCancel?.();
        break;
    }

    if (event.ctrlKey) {
      switch (event.key.toLowerCase()) {
        case 'j':
          event.preventDefault();
          onDuplicate();
          break;
        case 'c':
          event.preventDefault();
          onCopy();
          break;
        case 'v':
          event.preventDefault();
          onPaste();
          break;
        case 's':
          event.preventDefault();
          onSave();
          break;
      }
    }

    if (event.key === 'Delete') {
      onDelete();
    }
  }, [dispatch, onCancel, onCopy, onDelete, onDuplicate, onPaste, onSave]);

  const handleKeyUp = useCallback((event: KeyboardEvent) => {
    switch (event.key) {
      case 'Shift':
        dispatch(setShiftPressed(false));
        break;
      case 'Alt':
        dispatch(setAltPressed(false));
        break;
      case 'Control':
        dispatch(setCtrlPressed(false));
        break;
    }
  }, [dispatch]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [handleKeyDown, handleKeyUp]);
}