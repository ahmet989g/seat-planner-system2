// src/store/slices/plansSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { SvgObject } from '@/types/stage';

export interface Plan {
  id: string;
  name: string;
  objects: SvgObject[];
  createdAt: string;
  updatedAt: string;
}

interface PlansState {
  plans: Plan[];
}

const initialState: PlansState = {
  plans: [],
};

export const plansSlice = createSlice({
  name: 'plans',
  initialState,
  reducers: {
    addPlan: (state, action: PayloadAction<Plan>) => {
      state.plans.push(action.payload);
    },
    updatePlan: (state, action: PayloadAction<Plan>) => {
      const index = state.plans.findIndex(plan => plan.id === action.payload.id);
      if (index !== -1) {
        state.plans[index] = action.payload;
      }
    },
    deletePlan: (state, action: PayloadAction<string>) => {
      state.plans = state.plans.filter(plan => plan.id !== action.payload);
    },
    setPlans: (state, action: PayloadAction<Plan[]>) => {
      state.plans = action.payload;
    },
  },
});

export const { addPlan, updatePlan, deletePlan, setPlans } = plansSlice.actions;

export default plansSlice.reducer;