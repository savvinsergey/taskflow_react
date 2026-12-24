import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ProjectsApp } from '@taskflow/projects';
import './global.css';

const container = document.getElementById('root');
if (!container) throw new Error('#root element not found');

createRoot(container).render(
  <StrictMode>
    <ProjectsApp
      mode="standalone"
      config={{
        apiUrl: 'http://localhost:3001/api/',
      }}
    />
  </StrictMode>
);
