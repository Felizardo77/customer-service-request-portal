import { useAuth } from 'react-oidc-context';
import { Link } from 'react-router-dom';
import { auth0Logout } from '../../auth/oidcConfig';

export function AppHeader() {
  const auth = useAuth();

  return (
    <header className="flex items-center justify-between border-b border-slate-200 px-4 py-3 md:px-8">
      <nav className="flex gap-4 text-sm font-medium text-slate-700">
        <Link to="/" className="hover:text-slate-900">
          Pedidos
        </Link>
        {auth.isAuthenticated && (
          <Link to="/requests/new" className="hover:text-slate-900">
            Novo pedido
          </Link>
        )}
      </nav>
      {auth.isAuthenticated && (
        <div className="flex items-center gap-3 text-sm text-slate-600">
          <span>{auth.user?.profile.name ?? auth.user?.profile.email}</span>
          <button
            onClick={() => auth0Logout()}
            className="rounded-md border border-slate-300 px-3 py-1 hover:bg-slate-50"
          >
            Sair
          </button>
        </div>
      )}
    </header>
  );
}
