import {configureStore, EnhancedStore} from '@reduxjs/toolkit';
import {settingsReducer, SettingsState} from './settings-slice';

export function makeStore():  EnhancedStore<{settings: SettingsState}> {
  return configureStore({
    reducer: {
      settings: settingsReducer,
    },
  });
}

export const store = makeStore();

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];
