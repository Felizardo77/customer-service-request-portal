import { HttpResponse } from "msw";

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
