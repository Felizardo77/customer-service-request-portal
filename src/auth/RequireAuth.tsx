import { PropsWithChildren } from 'react';
import { useAuth } from 'react-oidc-context';

/**
 * Wraps routes that require an authenticated user.
 * - While the OIDC client is figuring out session state -> loading UI.
 * - If not authenticated -> triggers sign-in redirect.
 * - If authenticated -> renders children.
 */
export function RequireAuth({ children }: PropsWithChildren) {
  const auth = useAuth();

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
    auth.signinRedirect();
    return <p role="status">A redirecionar para o login…</p>;
  }

  return <>{children}</>;
}
