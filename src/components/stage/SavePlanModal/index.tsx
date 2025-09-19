// src/components/stage/SavePlanModal/index.tsx
'use client';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Modal } from '@/components/ui/Modal';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { addPlan, updatePlan } from '@/store/slices/plansSlice';
import { RootState } from '@/store';
import { v4 as uuidv4 } from 'uuid';

interface SavePlanModalProps {
  open: boolean;
  onClose: () => void;
  editingPlanId?: string;
}

export function SavePlanModal({ open, onClose, editingPlanId }: SavePlanModalProps) {
  const dispatch = useDispatch();
  const objects = useSelector((state: RootState) => state.stage.objects);

  const existingPlan = useSelector((state: RootState) =>
    state.plans.plans.find(plan => plan.id === editingPlanId)
  );

  const [planName, setPlanName] = useState(existingPlan?.name || '');
  const [error, setError] = useState('');

  useEffect(() => {
    if (existingPlan) {
      setPlanName(existingPlan.name);
    } else {
      setPlanName('');
    }
  }, [existingPlan, open]);

  const handleSave = () => {
    if (!planName.trim()) {
      setError('Plan name is required');
      return;
    }

    const now = new Date().toISOString();

    if (editingPlanId) {
      dispatch(updatePlan({
        id: editingPlanId,
        name: planName,
        objects,
        createdAt: existingPlan!.createdAt,
        updatedAt: now,
      }));
    } else {
      dispatch(addPlan({
        id: uuidv4(),
        name: planName,
        objects,
        createdAt: now,
        updatedAt: now,
      }));
    }

    // LocalStorage'ı güncelle
    const storageKey = 'stagePlanner.plans';
    const storedPlans = JSON.parse(localStorage.getItem(storageKey) || '[]');

    if (editingPlanId) {
      const updatedPlans = storedPlans.map((plan: any) =>
        plan.id === editingPlanId
          ? {
            ...plan,
            name: planName,
            objects,
            updatedAt: now
          }
          : plan
      );
      localStorage.setItem(storageKey, JSON.stringify(updatedPlans));
    } else {
      const newPlan = {
        id: uuidv4(),
        name: planName,
        objects,
        createdAt: now,
        updatedAt: now,
      };
      localStorage.setItem(storageKey, JSON.stringify([...storedPlans, newPlan]));
    }

    setError('');
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={editingPlanId ? 'Update Plan' : 'Save Plan'}
    >
      <div className="space-y-4">
        <div>
          <Input
            value={planName}
            onChange={(e) => setPlanName(e.target.value)}
            placeholder="Enter plan name"
            className={error ? 'border-red-500' : ''}
          />
          {error && (
            <p className="text-sm text-red-500 mt-1">{error}</p>
          )}
        </div>

        <div className="flex justify-end gap-2">
          <Button
            variant="outline"
            onClick={onClose}
          >
            Cancel
          </Button>
          <Button
            onClick={handleSave}
          >
            {editingPlanId ? 'Update' : 'Save'}
          </Button>
        </div>
      </div>
    </Modal>
  );
}