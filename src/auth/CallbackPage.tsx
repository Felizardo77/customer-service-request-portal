import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from 'react-oidc-context';

/**
 * Dedicated route for the OIDC redirect_uri (/callback).
 *
 * Important: this must NOT navigate away immediately. react-oidc-context
 * needs the `code`/`state` query params to still be present in the URL
 * when it processes the sign-in callback. Navigating away too early
 * (e.g. a bare `<Navigate to="/" replace />` on this route) strips those
 * params first and causes an infinite redirect loop back to the OIDC
 * provider's consent screen.
 *
 * Instead, we wait for `auth.isLoading` to settle before redirecting.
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
