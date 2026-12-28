import {StrictMode} from 'react';
import {createRoot, hydrateRoot} from 'react-dom/client';
import {isPrerendered} from './lib/prerendered';
import App from './App.tsx';
import './index.css';

const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

if (isPrerendered) hydrateRoot(root, app);
else createRoot(root).render(app);