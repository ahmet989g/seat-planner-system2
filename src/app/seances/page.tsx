// src/app/seances/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store';
import { setSeances, deleteSeance } from '@/store/slices/seanceSlice';
import { Button } from '@/components/ui/Button';
import { CreateSeanceModal } from '@/components/seance/CreateSeanceModal';
import { Pencil, Trash2, Plus, Calendar, Eye } from 'lucide-react';
import { setPlans } from '@/store/slices/plansSlice';
import { useRouter } from 'next/navigation';

export default function SeancesPage() {
  const dispatch = useDispatch();
  const router = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSeanceId, setEditingSeanceId] = useState<string | undefined>();

  const seances = useSelector((state: RootState) => state.seances.seances);
  const plans = useSelector((state: RootState) => state.plans.plans);

  useEffect(() => {
    // LocalStorage'dan seansları yükle
    const seancesKey = 'stagePlanner.seances';
    const storedSeances = JSON.parse(localStorage.getItem(seancesKey) || '[]');
    dispatch(setSeances(storedSeances));

    // LocalStorage'dan planları yükle
    const plansKey = 'stagePlanner.plans';
    const storedPlans = JSON.parse(localStorage.getItem(plansKey) || '[]');
    dispatch(setPlans(storedPlans));
  }, [dispatch]);

  const handleDelete = (seanceId: string) => {
    if (window.confirm('Are you sure you want to delete this seance?')) {
      dispatch(deleteSeance(seanceId));

      // LocalStorage'dan da sil
      const storageKey = 'stagePlanner.seances';
      const storedSeances = JSON.parse(localStorage.getItem(storageKey) || '[]');
      const updatedSeances = storedSeances.filter((seance: any) => seance.id !== seanceId);
      localStorage.setItem(storageKey, JSON.stringify(updatedSeances));
    }
  };

  const handleEdit = (seanceId: string) => {
    setEditingSeanceId(seanceId);
    setIsModalOpen(true);
  };

  const handleCreateNew = () => {
    setEditingSeanceId(undefined);
    setIsModalOpen(true);
  };

  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleString();
  };

  const getPlanName = (planId: string) => {
    return plans.find(plan => plan.id === planId)?.name || 'Unknown Plan';
  };

  return (
    <div className="container mx-auto p-4 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Seances</h1>
        <Button onClick={handleCreateNew}>
          <Plus className="h-4 w-4 mr-2" />
          Create New Seance
        </Button>
      </div>

      <div className="grid gap-4">
        {seances.map((seance) => (
          <div
            key={seance.id}
            className="border rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow bg-white"
          >
            <div className="flex justify-between items-start">
              <div>
                <h2 className="text-lg font-semibold">{seance.name}</h2>
                <div className="mt-2 space-y-1 text-sm text-gray-600">
                  <p className="flex items-center">
                    <Calendar className="h-4 w-4 mr-2" />
                    {formatDateTime(seance.date)}
                  </p>
                  <p>Plan: {getPlanName(seance.planId)}</p>
                </div>
                <div className="mt-3">
                  <h3 className="text-sm font-medium mb-1">Prices:</h3>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    {seance.categoryPrices.map((cp) => (
                      <div key={cp.categoryId} className="flex items-center justify-between">
                        <span>{cp.categoryId}:&nbsp;</span>
                        <span className="font-medium"> {cp.price}.00 TL</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => router.push(`/seances/${seance.id}/select-seats`)}
                >
                  <Eye className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleEdit(seance.id)}
                >
                  <Pencil className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleDelete(seance.id)}
                >
                  <Trash2 className="h-4 w-4 text-red-500" />
                </Button>
              </div>
            </div>
          </div>
        ))}

        {seances.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            No seances created yet. Click "Create New Seance" to get started.
          </div>
        )}
      </div>

      <CreateSeanceModal
        open={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingSeanceId(undefined);
        }}
        editingSeanceId={editingSeanceId}
      />
    </div>
  );
}