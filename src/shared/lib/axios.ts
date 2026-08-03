import axios, { AxiosError } from "axios";
import { UserManager } from "oidc-client-ts";
import { ErrorFormatter } from "../api/formatters/errorFormatter";
import type { ApiError } from "@/mocks/utils/problem";
import toast from "react-hot-toast";

const userManager = new UserManager({
  authority: import.meta.env.VITE_OIDC_AUTHORITY,
  client_id: import.meta.env.VITE_OIDC_CLIENT_ID,
  redirect_uri: import.meta.env.VITE_OIDC_REDIRECT_URI,
  scope: import.meta.env.VITE_OIDC_SCOPE,
});

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.request.use(async (config) => {
  const user = await userManager.getUser();

  if (user?.access_token) {
    config.headers.Authorization = `Bearer ${user.access_token}`;
  }

  return config;
});

apiClient.interceptors.response.use(
  (res) => res,
  async (error: AxiosError<ApiError>) => {
    if (error.response?.status === 401) {
      await userManager.signinRedirect();
    }

    const message = ErrorFormatter.format(
      error.response?.data ?? {
        title: error.message,
        status: String(error.response?.status ?? 0),
        detail: error.message,
      },
    );
    toast.error(message, { id: message });

    return Promise.reject(error);
  },
);

export default apiClient;
