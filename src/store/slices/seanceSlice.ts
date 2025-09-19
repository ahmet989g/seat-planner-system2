// src/store/slices/seanceSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface CategoryPrice {
  categoryId: string;
  price: number;
}

export interface Seance {
  id: string;
  name: string;
  date: string;
  planId: string;
  categoryPrices: CategoryPrice[];
  createdAt: string;
  updatedAt: string;
}

interface SeanceState {
  seances: Seance[];
}

const initialState: SeanceState = {
  seances: [],
};

export const seanceSlice = createSlice({
  name: 'seances',
  initialState,
  reducers: {
    addSeance: (state, action: PayloadAction<Seance>) => {
      state.seances.push(action.payload);
    },
    updateSeance: (state, action: PayloadAction<Seance>) => {
      const index = state.seances.findIndex(seance => seance.id === action.payload.id);
      if (index !== -1) {
        state.seances[index] = action.payload;
      }
    },
    deleteSeance: (state, action: PayloadAction<string>) => {
      state.seances = state.seances.filter(seance => seance.id !== action.payload);
    },
    setSeances: (state, action: PayloadAction<Seance[]>) => {
      state.seances = action.payload;
    },
  },
});

export const { addSeance, updateSeance, deleteSeance, setSeances } = seanceSlice.actions;

export default seanceSlice.reducer;