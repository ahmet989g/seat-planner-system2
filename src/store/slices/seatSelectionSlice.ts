// src/store/slices/seatSelectionSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface SelectedSeat {
  id: string;
  label: string;
  categoryId: string;
  price: number;
  rowLabel?: string;
}

interface SeatSelectionState {
  selectedSeats: SelectedSeat[];
  totalPrice: number;
}

const initialState: SeatSelectionState = {
  selectedSeats: [],
  totalPrice: 0,
};

export const seatSelectionSlice = createSlice({
  name: 'seatSelection',
  initialState,
  reducers: {
    toggleSeat: (state, action: PayloadAction<SelectedSeat>) => {
      const existingSeat = state.selectedSeats.find(seat => seat.id === action.payload.id);
      if (existingSeat) {
        state.selectedSeats = state.selectedSeats.filter(seat => seat.id !== action.payload.id);
        state.totalPrice -= action.payload.price;
      } else {
        state.selectedSeats.push(action.payload);
        state.totalPrice += action.payload.price;
      }
    },
    clearSelection: (state) => {
      state.selectedSeats = [];
      state.totalPrice = 0;
    },
    removeSeat: (state, action: PayloadAction<string>) => {
      const seat = state.selectedSeats.find(s => s.id === action.payload);
      if (seat) {
        state.selectedSeats = state.selectedSeats.filter(s => s.id !== action.payload);
        state.totalPrice -= seat.price;
      }
    },
  },
});

export const { toggleSeat, clearSelection, removeSeat } = seatSelectionSlice.actions;
export default seatSelectionSlice.reducer;