import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import App from '#client/App.js';
import { loadSavedSession } from '#client/connection/savedSession.js';
import { ErrorBoundary } from '#client/ErrorBoundary.js';
import { createClientStore } from '#client/store/clientStore.js';

const container = document.getElementById('root');
if (!container) throw new Error('Root element #root not found');

const store = createClientStore(loadSavedSession());

createRoot(container).render(
  <StrictMode>
    <ErrorBoundary>
      <Provider store={store}>
        <App />
      </Provider>
    </ErrorBoundary>
  </StrictMode>,
);
