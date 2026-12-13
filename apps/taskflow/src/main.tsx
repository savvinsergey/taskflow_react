import { StrictMode } from 'react';
import * as ReactDOM from 'react-dom/client';
import App from './app/app';
import {store} from "./app/store/store";
import {Provider} from "react-redux";
import {themeSet} from "./app/store/settings-slice";

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);

try {
  const savedTheme = localStorage.getItem('taskflow-theme');

  if (savedTheme === 'light' || savedTheme === 'dark') {
    store.dispatch(themeSet(savedTheme));
  }
} catch {
  console.warn('Не удалось инициализировать сохраненную тему')
}

async function bootstrap(): Promise<void> {
  if (
    import.meta.env.DEV &&
    import.meta.env.VITE_API_MOCKING === 'enabled'
  ) {
    const { worker } = await import('./mocks/browser');

    await worker.start({
      onUnhandledRequest: 'bypass',
    });
  }

  root.render(
    <StrictMode>
      <Provider store={store}>
        <App/>
      </Provider>
    </StrictMode>
  );
}

void bootstrap().catch((error) => {
  console.error('Не удалось запустить приложение', error);
});
