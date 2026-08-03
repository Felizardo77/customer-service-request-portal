import type { ApiError } from "@/mocks/utils/problem";
import { ERROR_MAP } from "@/shared/constants/apiErrorMapConfig";

export class ErrorFormatter {
  static format(error: ApiError): string {
    const status = Number(error.status);

    if (status === 500) {
      return ERROR_MAP[status || 0] || "Erro inesperado.";
    }

    return error.detail || error.title || ERROR_MAP[status || 0] || "Erro inesperado.";
  }
}
