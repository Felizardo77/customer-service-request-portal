import { ERROR_MAP } from "@/shared/constants/apiErrorMapConfig";
import { AxiosError } from "axios";

export class ErrorFormatter {
  static format(error: AxiosError): string {
    const status = error.response?.status;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const data = error.response?.data as any;

    if (status === 500 || !data?.message) {
      return ERROR_MAP[status || 0] || "Erro inesperado.";
    }

    return data.message;
  }
}
