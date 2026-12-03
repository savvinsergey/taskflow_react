import {configureStore, EnhancedStore} from '@reduxjs/toolkit';
import {settingsReducer, SettingsState} from './settings-slice';
import {projectSelectionReducer, ProjectSelectionState} from "./project-selection-slice";

export function makeStore():  EnhancedStore<{
  settings: SettingsState,
  projectSelection: ProjectSelectionState
}> {
  return configureStore({
    reducer: {
      settings: settingsReducer,
      projectSelection: projectSelectionReducer
    },
  });
}

export const store = makeStore();

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];
