import React from 'react';
import { createRoot } from 'react-dom/client';
import Portfolio from './Portfolio.jsx';

const mount = document.getElementById('portfolio-root');

if (mount) {
  createRoot(mount).render(
    <React.StrictMode>
      <Portfolio
        csrfToken={mount.dataset.csrfToken || ''}
        formStatus={mount.dataset.formStatus || ''}
        mailConfigured={mount.dataset.mailConfigured === 'true'}
      />
    </React.StrictMode>
  );
}
