import '@taskflow/ui/styles.css'
import '../styles.css';

import { useState, useEffect } from 'react';
import { Provider } from 'react-redux';

import { projectsApi } from '../entities/project';
import { App } from './app';
import { makeStore } from './store/store';
import type { AppDependencies } from '../shared/config';
import {themeSet} from "./store/settings-slice";

import type { PageLayoutMode } from '../shared/ui/PageLayout';

export type ProjectsAppMode = PageLayoutMode;

export interface ProjectsAppProps {
  config: AppDependencies;
  mode?: ProjectsAppMode;
}

export function ProjectsApp({ config, mode = 'standalone' }: ProjectsAppProps) {
  const [store] = useState(
    () => {
      const store = makeStore(config);

      try {
        const savedTheme = localStorage.getItem('taskflow-theme');

        if (savedTheme === 'light' || savedTheme === 'dark') {
          store.dispatch(themeSet(savedTheme));
        }
      } catch {
        console.warn('Не удалось инициализировать сохраненную тему')
      }

      return store;
    }
  );

  useEffect(() => {
    return () => {
      store.dispatch(projectsApi.util.resetApiState());
    };
  }, [store]);

  return (
    <Provider store={store}>
      <App mode={mode}/>
    </Provider>
  );
}
