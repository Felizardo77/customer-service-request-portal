import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider } from 'react-oidc-context';

import App from './App';
import { oidcConfig } from './auth/oidcConfig';
import { queryClient } from './lib/queryClient';
import './styles/index.css';

async function enableMocking() {
  // Only start the mock server when explicitly enabled, so the app can
  // also be pointed at a real backend just by flipping an env var.
  if (import.meta.env.VITE_USE_API_MOCKS !== 'true') return;
  const { worker } = await import('./mocks/browser');
  return worker.start({ onUnhandledRequest: 'bypass' });
}

enableMocking().then(() => {
  ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
    // NOTE: intentionally not wrapped in <React.StrictMode>. StrictMode
    // double-invokes effects in dev, which makes react-oidc-context try
    // to process the Auth0 signin callback twice; the second attempt
    // fails because the one-time `state`/`code` pair was already
    // consumed, which was causing an infinite redirect loop back to the
    // Auth0 consent screen.
    <AuthProvider {...oidcConfig}>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </QueryClientProvider>
    </AuthProvider>,
  );
});

