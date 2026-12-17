import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { StandaloneApp } from "./StandaloneApp";

const container = document.getElementById('root');
if (!container) throw new Error('#root element not found');

createRoot(container).render(
  <StrictMode>
    <StandaloneApp />
  </StrictMode>
);
