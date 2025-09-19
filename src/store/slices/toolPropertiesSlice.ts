// Original source path: /src/store/slices/toolPropertiesSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Category {
  id: string;
  name: string;
  color: string;
}

interface ToolPropertiesState {
  categories: Category[];
  rowSpacing: number;
  seatSpacing: number;
  selectedCategories: string[];
  selectedSeatLabeling: string;
  startAt: number;
  seatDirection: boolean;
}

const initialState: ToolPropertiesState = {
  categories: [
    { id: 'cat-1', name: 'Standard', color: '#607D8B' },
    { id: 'cat-2', name: 'VIP', color: '#1976D2' },
    { id: 'cat-3', name: 'Premium', color: '#D32F2F' },
    { id: 'cat-4', name: 'Student', color: '#388E3C' },
    { id: 'cat-5', name: 'Wheelchair', color: '#7B1FA2' }
  ],
  rowSpacing: 10,
  seatSpacing: 10,
  selectedCategories: [],
  selectedSeatLabeling: 'none',
  startAt: 1,
  seatDirection: false,
};

export const toolPropertiesSlice = createSlice({
  name: 'toolProperties',
  initialState,
  reducers: {
    setCategories: (state, action: PayloadAction<Category[]>) => {
      state.categories = action.payload;
    },
    addCategory: (state, action: PayloadAction<Category>) => {
      state.categories.push(action.payload);
    },
    updateCategory: (state, action: PayloadAction<Category>) => {
      const index = state.categories.findIndex(cat => cat.id === action.payload.id);
      if (index !== -1) {
        state.categories[index] = action.payload;
      }
    },
    deleteCategory: (state, action: PayloadAction<string>) => {
      state.categories = state.categories.filter(cat => cat.id !== action.payload);
    },
    setRowSpacing: (state, action: PayloadAction<number>) => {
      state.rowSpacing = action.payload;
    },
    setSeatSpacing: (state, action: PayloadAction<number>) => {
      state.seatSpacing = action.payload;
    },
  },
});

export const {
  setCategories,
  addCategory,
  updateCategory,
  deleteCategory,
  setRowSpacing,
  setSeatSpacing,
} = toolPropertiesSlice.actions;

export default toolPropertiesSlice.reducer;