import { HttpResponse } from "msw";
import { ZodError } from "zod";

export type ApiError = { title: string; status: number | string; detail?: string };

/**
 * Returns error message
 * @param status
 * @param title
 * @param detail
 * @returns HttpResponse
 */
export function problem(status: number, title: string, detail?: string) {
  return HttpResponse.json({ title, status, detail }, { status });
}

export function validationProblem(
  status: number,
  title: string,
  zodError: ZodError,
) {
  const errors: Record<string, string[]> = {};
  for (const issue of zodError.issues) {
    const key = issue.path.join(".") || "_root";
    errors[key] = [...(errors[key] ?? []), issue.message];
  }
  return HttpResponse.json({ title, status, errors }, { status });
}
