// src/app/seances/[id]/select-seats/page.tsx
'use client';

import { useEffect } from 'react';
import { useParams } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store';
import { setPlans } from '@/store/slices/plansSlice';
import { setSeances } from '@/store/slices/seanceSlice';
import { SeatSelectionCanvas } from '@/components/seance/SeatSelectionCanvas';
import { SelectedSeatsPanel } from '@/components/seance/SelectedSeatsPanel';
import { clearSelection } from '@/store/slices/seatSelectionSlice';

export default function SeatSelectionPage() {
  const params = useParams();
  const dispatch = useDispatch();
  const seanceId = params.id as string;

  const seance = useSelector((state: RootState) =>
    state.seances.seances.find(s => s.id === seanceId)
  );
  const plan = useSelector((state: RootState) =>
    state.plans.plans.find(p => p.id === seance?.planId)
  );

  useEffect(() => {
    // Seans değiştiğinde seçili koltukları temizle
    dispatch(clearSelection());
  }, [seanceId, dispatch]);

  useEffect(() => {
    // Load plans and seances from localStorage
    const plansKey = 'stagePlanner.plans';
    const seancesKey = 'stagePlanner.seances';

    const storedPlans = JSON.parse(localStorage.getItem(plansKey) || '[]');
    const storedSeances = JSON.parse(localStorage.getItem(seancesKey) || '[]');

    dispatch(setPlans(storedPlans));
    dispatch(setSeances(storedSeances));
  }, [dispatch]);

  if (!seance || !plan) {
    return <div>Loading...</div>;
  }

  return (
    <div className="h-screen flex flex-col">
      <header className="h-16 bg-white border-b flex items-center justify-between px-6">
        <div>
          <h1 className="text-xl font-semibold">{seance.name}</h1>
          <p className="text-sm text-gray-500">
            {new Date(seance.date).toLocaleString()}
          </p>
        </div>
      </header>
      <SelectedSeatsPanel seanceId={seanceId} />

      <main className="flex-1 overflow-hidden">
        <SeatSelectionCanvas
          plan={plan}
          seance={seance}
        />
      </main>
    </div>
  );
}