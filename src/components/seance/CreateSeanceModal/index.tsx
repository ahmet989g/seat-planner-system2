// src/components/seance/CreateSeanceModal/index.tsx
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { v4 as uuidv4 } from 'uuid';
import { Modal } from '@/components/ui/Modal';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Select } from '@/components/ui/Select';
import { RootState } from '@/store';
import { addSeance, updateSeance, Seance } from '@/store/slices/seanceSlice';

interface CreateSeanceModalProps {
  open: boolean;
  onClose: () => void;
  editingSeanceId?: string;
}

export function CreateSeanceModal({ open, onClose, editingSeanceId }: CreateSeanceModalProps) {
  const dispatch = useDispatch();
  const plans = useSelector((state: RootState) => state.plans.plans);
  const categories = useSelector((state: RootState) => state.toolProperties.categories);
  const existingSeance = useSelector((state: RootState) =>
    state.seances.seances.find(seance => seance.id === editingSeanceId)
  );

  const [name, setName] = useState('');
  const [date, setDate] = useState('');
  const [planId, setPlanId] = useState('');
  const [categoryPrices, setCategoryPrices] = useState<Array<{ categoryId: string; price: number }>>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Modal açıldığında veya editingSeanceId değiştiğinde form verilerini yükle
  useEffect(() => {
    if (existingSeance) {
      setName(existingSeance.name);
      setDate(existingSeance.date.split('.')[0]); // ISO string'i input formatına çevir
      setPlanId(existingSeance.planId);
      setCategoryPrices(existingSeance.categoryPrices);
    } else {
      setName('');
      setDate('');
      setPlanId('');
      setCategoryPrices([]);
    }
  }, [existingSeance, open]);

  // Plan değiştiğinde kategorileri güncelle
  useEffect(() => {
    if (planId) {
      const selectedPlan = plans.find(p => p.id === planId);
      if (selectedPlan) {
        // Plandaki tüm kategorileri topla
        const planCategories = new Set<string>();
        selectedPlan.objects.forEach(obj => {
          if ('categories' in obj.properties && Array.isArray(obj.properties.categories)) {
            obj.properties.categories.forEach(cat => planCategories.add(cat));
          }
        });

        // Mevcut fiyatları koru, yeni kategoriler için 0 fiyat ata
        const newCategoryPrices = Array.from(planCategories).map(categoryId => ({
          categoryId,
          price: categoryPrices.find(cp => cp.categoryId === categoryId)?.price || 0
        }));

        setCategoryPrices(newCategoryPrices);
      }
    }
  }, [planId]);

  const handlePlanChange = (newPlanId: string) => {
    setPlanId(newPlanId);
  };

  const handlePriceChange = (categoryId: string, price: string) => {
    const numericPrice = price === '' ? 0 : parseFloat(price);
    setCategoryPrices(prev =>
      prev.map(cp =>
        cp.categoryId === categoryId ? { ...cp, price: numericPrice } : cp
      )
    );
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!name.trim()) newErrors.name = 'Name is required';
    if (!date) newErrors.date = 'Date is required';
    if (!planId) newErrors.planId = 'Plan is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (!validateForm()) return;

    const now = new Date().toISOString();
    const seanceData: Seance = {
      id: editingSeanceId || uuidv4(),
      name,
      date: new Date(date).toISOString(),
      planId,
      categoryPrices,
      createdAt: editingSeanceId ? existingSeance!.createdAt : now,
      updatedAt: now,
    };

    if (editingSeanceId) {
      dispatch(updateSeance(seanceData));
    } else {
      dispatch(addSeance(seanceData));
    }

    // LocalStorage güncelleme
    const storageKey = 'stagePlanner.seances';
    const storedSeances = JSON.parse(localStorage.getItem(storageKey) || '[]');
    const updatedSeances = editingSeanceId
      ? storedSeances.map((s: Seance) => s.id === editingSeanceId ? seanceData : s)
      : [...storedSeances, seanceData];
    localStorage.setItem(storageKey, JSON.stringify(updatedSeances));

    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={editingSeanceId ? 'Edit Seance' : 'Create Seance'}
    >
      <div className="space-y-6">
        <div>
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter seance name"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Date and Time</label>
          <input
            type="datetime-local"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full px-3 py-2 border rounded-md"
          />
          {errors.date && (
            <p className="text-sm text-red-500 mt-1">{errors.date}</p>
          )}
        </div>

        <div>
          <Select
            label="Stage Plan"
            value={planId}
            onChange={handlePlanChange}
            options={plans.map(plan => ({
              value: plan.id,
              label: plan.name
            }))}
          />
        </div>

        {planId && (
          <div>
            <h3 className="font-medium mb-4">Category Prices</h3>
            <div className="space-y-3">
              {categoryPrices.map(({ categoryId, price }) => {
                const category = categories.find(cat => cat.id === categoryId);
                return (
                  <div key={categoryId} className="flex items-center gap-4">
                    <span className="flex-1">{category?.name || categoryId}</span>
                    <input
                      type="number"
                      value={price || ''}
                      onChange={(e) => handlePriceChange(categoryId, e.target.value)}
                      className="w-32 p-2 border rounded"
                      placeholder="0.00"
                      min="0"
                      step="0.01"
                    />
                  </div>
                );
              })}
            </div>
          </div>
        )}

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
            {editingSeanceId ? 'Update' : 'Create'}
          </Button>
        </div>
      </div>
    </Modal>
  );
}