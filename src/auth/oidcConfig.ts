import type { AuthProviderProps } from 'react-oidc-context';

// Standards-compliant OIDC config (works with Keycloak, Auth0, etc.).
// All values come from environment variables — see .env.example.
export const oidcConfig: AuthProviderProps = {
  authority: import.meta.env.VITE_OIDC_AUTHORITY,
  client_id: import.meta.env.VITE_OIDC_CLIENT_ID,
  redirect_uri: import.meta.env.VITE_OIDC_REDIRECT_URI,
  scope: import.meta.env.VITE_OIDC_SCOPE,
  onSigninCallback: () => {
    // Strip the OIDC response params from the URL after login.
    window.history.replaceState({}, document.title, window.location.pathname);
  },
};

/**
 * Auth0's logout endpoint isn't fully OIDC-standard: instead of a plain
 * `post_logout_redirect_uri` it expects `client_id` + `returnTo` as query
 * params on `/v2/logout`. Call this instead of `auth.removeUser()` when
 * the provider is Auth0. Fully standards-compliant providers (Keycloak,
 * etc.) can just use the default `auth.signoutRedirect()` from
 * react-oidc-context instead.
 */
export function auth0Logout() {
  const returnTo = window.location.origin;
  const logoutUrl = new URL(`${import.meta.env.VITE_OIDC_AUTHORITY}/v2/logout`);
  logoutUrl.searchParams.set('client_id', import.meta.env.VITE_OIDC_CLIENT_ID);
  logoutUrl.searchParams.set('returnTo', returnTo);
  window.location.href = logoutUrl.toString();
}


