import { Routes, Route, Navigate } from 'react-router-dom';
import { RequireAuth } from '../auth/RequireAuth';
import { CallbackPage } from '../auth/CallbackPage';
import { RequestsListPage } from '../modules/requests/pages/RequestsListPage';
import { RequestDetailPage } from '../modules/requests/pages/RequestDetailPage';
import { NewRequestPage } from '../modules/requests/pages/NewRequestPage';

export function AppRoutes() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <RequireAuth>
            <RequestsListPage />
          </RequireAuth>
        }
      />
      <Route
        path="/requests/new"
        element={
          <RequireAuth>
            <NewRequestPage />
          </RequireAuth>
        }
      />
      <Route
        path="/requests/:requestId"
        element={
          <RequireAuth>
            <RequestDetailPage />
          </RequireAuth>
        }
      />
      {/* react-oidc-context lands here after a successful sign-in redirect */}
      <Route path="/callback" element={<CallbackPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
