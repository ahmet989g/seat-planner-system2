// src/store/slices/seatSelectionEditorSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface SelectedSeatInfo {
  groupId: string;
  seatIndex: number;
}

interface SeatSelectionEditorState {
  selectedSeatInfo: SelectedSeatInfo | null;
}

const initialState: SeatSelectionEditorState = {
  selectedSeatInfo: null
};

export const seatSelectionEditorSlice = createSlice({
  name: 'seatSelectionEditor',
  initialState,
  reducers: {
    setSelectedSeat: (state, action: PayloadAction<SelectedSeatInfo | null>) => {
      state.selectedSeatInfo = action.payload;
    }
  }
});

export const { setSelectedSeat } = seatSelectionEditorSlice.actions;
export default seatSelectionEditorSlice.reducer;