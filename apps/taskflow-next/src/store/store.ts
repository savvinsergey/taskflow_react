import { configureStore } from '@reduxjs/toolkit';
import { projectSelectionReducer } from './project-selection-slice';

export function makeStore() {
  return configureStore({
    reducer: {
      projectSelection: projectSelectionReducer,
    },
  });
}

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];
