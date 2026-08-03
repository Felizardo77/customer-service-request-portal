import { PropsWithChildren, useEffect, useRef } from 'react';
import { useAuth } from 'react-oidc-context';

/**
 * Wraps routes that require an authenticated user.
 * - While the OIDC client is figuring out session state -> loading UI.
 * - If not authenticated -> triggers sign-in redirect, but only once
 *   automatically. If it fails and we land back here unauthenticated a
 *   second time, we stop and show a manual retry button instead of
 *   silently redirecting again — an automatic retry loop is exactly
 *   what produces an infinite bounce to the provider's consent screen
 *   when something about the callback processing is broken.
 */

export function RequireAuth({ children }: PropsWithChildren) {
  const auth = useAuth();
  const hasAttemptedSignIn = useRef(false);

  useEffect(() => {
    if (!auth.isLoading && !auth.isAuthenticated && !auth.error && !hasAttemptedSignIn.current) {
      hasAttemptedSignIn.current = true;
      auth.signinRedirect();
    }
  }, [auth]);

  if (auth.isLoading) {
    return <p role="status">A validar sessão…</p>;
  }

  if (auth.error) {
    return (
      <div role="alert">
        <p>Erro de autenticação: {auth.error.message}</p>
        <button onClick={() => auth.signinRedirect()}>Tentar novamente</button>
      </div>
    );
  }

  if (!auth.isAuthenticated) {
    if (hasAttemptedSignIn.current) {
      return (
        <div role="status">
          <p>A aguardar login…</p>
          <button onClick={() => auth.signinRedirect()}>Entrar</button>
        </div>
      );
    }
    return <p role="status">A redirecionar para o login…</p>;
  }

  return <>{children}</>;
}
