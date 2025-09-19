// Original source path: src/components/stage/StageEditor/index.tsx
'use client';

import { useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { useDispatch } from 'react-redux';
import { loadPlan } from '@/store/slices/stageSlice';
import { Canvas } from '../Canvas';
import { Toolbox } from '../Toolbox';
import { Properties } from '../Properties';
import { TopPanel } from './TopPanel';
import { StatusBar } from './StatusBar';

export function StageEditor() {
  const dispatch = useDispatch();
  const searchParams = useSearchParams();
  const planId = searchParams.get('planId');

  useEffect(() => {
    if (planId) {
      // LocalStorage'dan planı yükle
      const storageKey = 'stagePlanner.plans';
      const storedPlans = JSON.parse(localStorage.getItem(storageKey) || '[]');
      const plan = storedPlans.find((p: any) => p.id === planId);

      if (plan) {
        dispatch(loadPlan(plan.objects));
      }
    } else {
      // planId yoksa boş plan yükle
      dispatch(loadPlan([]));
    }
  }, [planId, dispatch]);

  return (
    <div className="h-[calc(100vh-64px-28px-32px)] flex flex-col">
      <TopPanel editingPlanId={planId} />

      <div className="flex-1 flex overflow-hidden">
        <Toolbox />

        <div className="relative flex-1">
          <Canvas />
          <StatusBar />
        </div>

        <Properties />
      </div>
    </div>
  );
}