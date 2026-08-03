import type { AuthProviderProps } from "react-oidc-context";

// Standards-compliant OIDC configuration (compatible with Keycloak, Auth0, etc.).
// All parameters are derived from environment variables — see .env.example.
export const oidcConfig: AuthProviderProps = {
  authority: import.meta.env.VITE_OIDC_AUTHORITY,
  client_id: import.meta.env.VITE_OIDC_CLIENT_ID,
  redirect_uri: import.meta.env.VITE_OIDC_REDIRECT_URI,
  scope: import.meta.env.VITE_OIDC_SCOPE,
  onSigninCallback: () => {
    // Clean up OIDC response parameters from the URL after a successful login.
    window.history.replaceState({}, document.title, window.location.pathname);
  },
};

/**
 * Auth0's logout endpoint deviates slightly from the OIDC standard: instead
 * of recognizing `post_logout_redirect_uri`, it expects `client_id` and `returnTo`
 * as query parameters on `/v2/logout`. Fully compliant providers (like Keycloak)
 * can simply invoke the default `auth.signoutRedirect()` from react-oidc-context.
 *
 * IMPORTANT: This only terminates the Auth0 server session. It does NOT clear
 * the local user state or tokens stored by react-oidc-context in sessionStorage.
 * Redirecting via `window.location.href = logoutUrl` without clearing local state
 * leaves the app in an authenticated state upon return.
 * To log out properly, call `auth.removeUser()` first (see AppHeader) to clear
 * the local session before redirecting.
 */
export function buildAuth0LogoutUrl() {
  const returnTo = window.location.origin;
  const logoutUrl = new URL(`${import.meta.env.VITE_OIDC_AUTHORITY}/v2/logout`);
  logoutUrl.searchParams.set("client_id", import.meta.env.VITE_OIDC_CLIENT_ID);
  logoutUrl.searchParams.set("returnTo", returnTo);
  return logoutUrl.toString();
}
