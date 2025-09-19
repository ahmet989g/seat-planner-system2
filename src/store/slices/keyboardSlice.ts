// Original source path: /src/store/slices/keyboardSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface KeyboardState {
  isShiftPressed: boolean;
  isAltPressed: boolean;
  isCtrlPressed: boolean;
}

const initialState: KeyboardState = {
  isShiftPressed: false,
  isAltPressed: false,
  isCtrlPressed: false,
};

const keyboardSlice = createSlice({
  name: 'keyboard',
  initialState,
  reducers: {
    setShiftPressed: (state, action: PayloadAction<boolean>) => {
      state.isShiftPressed = action.payload;
    },
    setAltPressed: (state, action: PayloadAction<boolean>) => {
      state.isAltPressed = action.payload;
    },
    setCtrlPressed: (state, action: PayloadAction<boolean>) => {
      state.isCtrlPressed = action.payload;
    },
  },
});

export const { 
  setShiftPressed, 
  setAltPressed, 
  setCtrlPressed 
} = keyboardSlice.actions;

export default keyboardSlice.reducer;