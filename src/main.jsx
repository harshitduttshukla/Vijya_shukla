import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import { installContactClickTracking } from './utils/track';
import './styles.css';
import './seo-fixes.css';

const container = document.getElementById('root');
const application = (
  <React.StrictMode>
    <App pathname={window.location.pathname} />
  </React.StrictMode>
);

installContactClickTracking();

if (container.hasChildNodes()) {
  hydrateRoot(container, application);
} else {
  createRoot(container).render(application);
}
