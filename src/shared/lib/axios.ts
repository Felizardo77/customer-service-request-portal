import axios, { AxiosError } from "axios";
import toast from "react-hot-toast";
import { ErrorFormatter } from "../api/formatters/errorFormatter";

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.response.use(
  (res) => res,
  (error: AxiosError) => {
    const message = ErrorFormatter.format(error);
    toast.error(message, { id: message });

    return Promise.reject(error);
  },
);

export default apiClient;
