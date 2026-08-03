import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from 'react-oidc-context';

/**
 * Dedicated route for the OIDC redirect_uri (/callback).
 *
 * Important: Do NOT navigate away immediately. The react-oidc-context 
 * provider requires the `code` and `state` query parameters to remain 
 * present in the URL while processing the sign-in callback. 
 * 
 * Navigating away prematurely (e.g., using a bare `<Navigate to="/" replace />`) 
 * strips these parameters, causing an infinite redirect loop back to the 
 * OIDC provider's consent screen. Instead, wait for `auth.isLoading` to settle 
 * before triggering the redirect.
 */

export function CallbackPage() {
  const auth = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!auth.isLoading) {
      navigate('/', { replace: true });
    }
  }, [auth.isLoading, navigate]);

  if (auth.error) {
    return (
      <div role="alert">
        <p>Erro ao concluir o login: {auth.error.message}</p>
        <button onClick={() => auth.signinRedirect()}>Tentar novamente</button>
      </div>
    );
  }

  return <p role="status">A concluir sessão…</p>;
}
