// Original source path: /src/store/slices/toolSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface ToolState {
  selectedTool: string | null;
}

const initialState: ToolState = {
  selectedTool: null,
};

export const toolSlice = createSlice({
  name: 'tool',
  initialState,
  reducers: {
    setSelectedTool: (state, action: PayloadAction<string>) => {
      state.selectedTool = action.payload;
    },
  },
});

export const { setSelectedTool } = toolSlice.actions;
export default toolSlice.reducer;