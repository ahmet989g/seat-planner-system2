// Original source path: /src/store/index.ts
import { configureStore } from '@reduxjs/toolkit';
import stageReducer from './slices/stageSlice';
import toolReducer from './slices/toolSlice';
import toolPropertiesReducer from './slices/toolPropertiesSlice';
import keyboardReducer from './slices/keyboardSlice';
import plansReducer from './slices/plansSlice';
import seanceReducer from './slices/seanceSlice';
import seatSelectionReducer from './slices/seatSelectionSlice';
import seatSelectionEditorReducer from './slices/seatSelectionEditorSlice';

export const store = configureStore({
  reducer: {
    stage: stageReducer,
    tool: toolReducer,
    toolProperties: toolPropertiesReducer,
    keyboard: keyboardReducer,
    plans: plansReducer,
    seances: seanceReducer,
    seatSelection: seatSelectionReducer,
    seatSelectionEditor: seatSelectionEditorReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;