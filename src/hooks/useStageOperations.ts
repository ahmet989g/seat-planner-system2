// Original source path: /src/hooks/useStageOperations.ts
'use client';

import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store';
import {
  addObject,
  deleteObject,
  setSelectedObjects,
} from '@/store/slices/stageSlice';

export function useStageOperations() {
  const dispatch = useDispatch();
  const selectedObjectIds = useSelector((state: RootState) => state.stage.selectedObjectIds);
  const objects = useSelector((state: RootState) => state.stage.objects);

  const handleDelete = useCallback(() => {
    selectedObjectIds.forEach(id => {
      dispatch(deleteObject(id));
    });
    dispatch(setSelectedObjects([]));
  }, [dispatch, selectedObjectIds]);

  const handleDuplicate = useCallback(() => {
    const selectedObjects = objects.filter(obj => selectedObjectIds.includes(obj.id));
    selectedObjects.forEach(obj => {
      const newObject = {
        ...obj,
        id: undefined,
        properties: {
          ...obj.properties,
          // Eğer koltuk grubu ise, koltukları kaydırarak kopyala
          ...(obj.type === 'seatGroup' && {
            seats: obj.properties.seats.map(seat => ({
              x: seat.x + 20,
              y: seat.y + 20,
            }))
          }),
          // Eğer alan veya metin ise, pozisyonu kaydır
          ...(obj.type !== 'seatGroup' && {
            x: obj.properties.x + 20,
            y: obj.properties.y + 20,
          })
        }
      };
      dispatch(addObject(newObject));
    });
  }, [dispatch, objects, selectedObjectIds]);

  const handleCopy = useCallback(() => {
    const selectedObjects = objects.filter(obj => selectedObjectIds.includes(obj.id));
    sessionStorage.setItem('copiedStageObjects', JSON.stringify(selectedObjects));
  }, [objects, selectedObjectIds]);

  const handlePaste = useCallback(() => {
    const copiedObjects = JSON.parse(sessionStorage.getItem('copiedStageObjects') || '[]');
    copiedObjects.forEach(obj => {
      const newObject = {
        ...obj,
        id: undefined,
        properties: {
          ...obj.properties,
          // Kopyalanan nesneleri orijinalinden biraz uzağa yerleştir
          ...(obj.type === 'seatGroup' && {
            seats: obj.properties.seats.map(seat => ({
              x: seat.x + 20,
              y: seat.y + 20,
            }))
          }),
          ...(obj.type !== 'seatGroup' && {
            x: obj.properties.x + 20,
            y: obj.properties.y + 20,
          })
        }
      };
      dispatch(addObject(newObject));
    });
  }, [dispatch]);

  const handleSave = useCallback(() => {
    sessionStorage.setItem('savedStageObjects', JSON.stringify(objects));
  }, [objects]);

  return {
    handleDelete,
    handleDuplicate,
    handleCopy,
    handlePaste,
    handleSave,
  };
}