// src/app/plans/page.tsx
'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store';
import { setPlans, deletePlan, Plan } from '@/store/slices/plansSlice';
import { loadPlan } from '@/store/slices/stageSlice';
import { Button } from '@/components/ui/Button';
import { Pencil, Trash2, Plus } from 'lucide-react';

export default function PlansPage() {
  const router = useRouter();
  const dispatch = useDispatch();
  const plans = useSelector((state: RootState) => state.plans.plans);

  useEffect(() => {
    // LocalStorage'dan planları yükle
    const storageKey = 'stagePlanner.plans';
    const storedPlans = JSON.parse(localStorage.getItem(storageKey) || '[]');
    dispatch(setPlans(storedPlans));
  }, [dispatch]);

  const handleDelete = (planId: string) => {
    if (window.confirm('Are you sure you want to delete this plan?')) {
      dispatch(deletePlan(planId));

      // LocalStorage'dan da sil
      const storageKey = 'stagePlanner.plans';
      const storedPlans = JSON.parse(localStorage.getItem(storageKey) || '[]');
      const updatedPlans = storedPlans.filter((plan: Plan) => plan.id !== planId);
      localStorage.setItem(storageKey, JSON.stringify(updatedPlans));
    }
  };

  const handleEdit = (planId: string) => {
    router.push(`/?planId=${planId}`);
  };

  const handleCreateNew = () => {
    dispatch(loadPlan([])); // State'i temizle
    router.push('/');
  };

  return (
    <div className="container mx-auto p-4 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Stage Plans</h1>
        <Button onClick={handleCreateNew}>
          <Plus className="h-4 w-4 mr-2" />
          Create New Plan
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {plans.map((plan) => (
          <div
            key={plan.id}
            className="border rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow bg-gray-300"
          >
            <div className="flex justify-between items-start mb-2">
              <h2 className="text-lg font-semibold">{plan.name}</h2>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleEdit(plan.id)}
                >
                  <Pencil className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleDelete(plan.id)}
                >
                  <Trash2 className="h-4 w-4 text-red-500" />
                </Button>
              </div>
            </div>

            <div className="text-sm text-gray-500">
              <p>Created: {new Date(plan.createdAt).toLocaleDateString()}</p>
              <p>Last updated: {new Date(plan.updatedAt).toLocaleDateString()}</p>
            </div>
          </div>
        ))}

        {plans.length === 0 && (
          <div className="col-span-full text-center py-8 text-gray-500">
            No plans created yet. Click 'Create New Plan' to get started.
          </div>
        )}
      </div>
    </div>
  );
}