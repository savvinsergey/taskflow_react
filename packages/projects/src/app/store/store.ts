import {configureStore} from '@reduxjs/toolkit';
import {settingsReducer} from './settings-slice';
import {projectSelectionReducer} from "../../features/project-selection";
import { projectsApi } from '../../entities/project';
import type { AppDependencies } from '../../shared/config';

export function makeStore(dependencies: AppDependencies) {
  return configureStore({
    reducer: {
      settings: settingsReducer,
      projectSelection: projectSelectionReducer,
      [projectsApi.reducerPath]: projectsApi.reducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        thunk: {
          extraArgument: dependencies,
        },
      }).concat(projectsApi.middleware),
  });
}

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];
