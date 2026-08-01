import axios from 'axios';

// TODO: wire this up to the OIDC access token once the auth flow is in
// place, e.g. via an axios request interceptor that reads
// `auth.user?.access_token` from react-oidc-context and sets the
// Authorization header. Also handle 401 (redirect to sign-in) and
// surface ProblemDetails (RFC 7807) bodies from failed requests.
export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});
