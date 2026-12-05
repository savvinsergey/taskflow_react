import {configureStore} from '@reduxjs/toolkit';
import {settingsReducer} from './settings-slice';
import {projectSelectionReducer} from "./project-selection-slice";
import {projectsApi} from "../api/projects-api-slice";

export function makeStore() {
  return configureStore({
    reducer: {
      settings: settingsReducer,
      projectSelection: projectSelectionReducer,
      [projectsApi.reducerPath]: projectsApi.reducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(projectsApi.middleware),
  });
}

export const store = makeStore();

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];
