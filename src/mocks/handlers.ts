import { http, HttpResponse } from "msw";
import type { ServiceRequest } from "@/modules/requests/@types/requests.types";
import { listServiceRequestsQuerySchema } from "@/modules/requests/schemas/input/listServiceRequestsQuerySchema";
import { problem, validationProblem } from "./utils/problem";
import { filterRequests } from "./utils/filterRequests";
import { sortRequests } from "./utils/sortRequests";
import { paginateRequests } from "./utils/paginateRequests";
import { createRequest, getAllRequests, getRequestById, updateRequestStatus } from "./utils/requestStore";
import { CreateServiceRequestSchema } from "@/modules/requests/schemas/input/createServiceRequestSchema";

// Mock data mirrors the examples in frontend-challenge-api_openapi.yaml.
// Data is persisted in sessionStorage (see ./utils/requestStore.ts)
// to ensure created/updated requests reflect in listings and survive
// page navigation.

function forcedErrorResponse(request: Request) {
  const url = new URL(request.url);
  const forcedStatus =
    request.headers.get("x-mock-error") ?? url.searchParams.get("mockError");

  switch (forcedStatus) {
    case "401":
      return problem(401, "Unauthorized", "Authentication is required.");
    case "403":
      return problem(
        403,
        "Forbidden",
        "You do not have permission to access this resource.",
      );
    case "500":
      return problem(500, "Internal Server Error", "An unexpected server error occurred.");
    default:
      return null;
  }
}

export const handlers = [
  http.get("*/requests", ({ request }) => {
    const forcedError = forcedErrorResponse(request);
    if (forcedError) return forcedError;

    const url = new URL(request.url);
    const rawParams = Object.fromEntries(url.searchParams);

    const validation = listServiceRequestsQuerySchema.safeParse(rawParams);
    if (!validation.success) {
      const issue = validation.error.issues[0];
      const detail =
        issue.code === "unrecognized_keys"
          ? `"${issue.keys.join(", ")}" is not a supported query parameter.`
          : `"${issue.path.join(".")}": ${issue.message}`;
      return problem(400, "Invalid query parameters", detail);
    }

    const { search, status, priority, sort, page, pageSize } = validation.data;

    const filtered = filterRequests(getAllRequests(), {
      search,
      status,
      priority,
    });
    const sorted = sortRequests(filtered, sort);
    const responseBody = paginateRequests(sorted, page, pageSize);

    return HttpResponse.json(responseBody);
  }),

  http.get("*/requests/:requestId", ({ params, request }) => {
    const forcedError = forcedErrorResponse(request);
    if (forcedError) return forcedError;

    const found = getRequestById(params.requestId as string);
    if (!found) {
      return problem(
        404,
        "Service request not found",
        `No request with id "${params.requestId}".`,
      );
    }
    return HttpResponse.json(found);
  }),

  http.post("*/requests", async ({ request }) => {
    const forcedError = forcedErrorResponse(request);
    if (forcedError) return forcedError;

    let rawBody: unknown;
    try {
      rawBody = await request.json();
    } catch {
      return problem(400, "Invalid JSON body");
    }

    const validation = CreateServiceRequestSchema.safeParse(rawBody);
    if (!validation.success) {
      return validationProblem(422, "Validation failed", validation.error);
    }

    const created = createRequest(validation.data);
    return HttpResponse.json(created, { status: 201 });
  }),

  http.patch("*/requests/:requestId/status", async ({ params, request }) => {
    const forcedError = forcedErrorResponse(request);
    if (forcedError) return forcedError;

    let payload: { status: ServiceRequest["status"]; version: number };
    try {
      payload = (await request.json()) as typeof payload;
    } catch {
      return problem(400, "Invalid JSON body");
    }

    const result = updateRequestStatus(
      params.requestId as string,
      payload.status,
      payload.version,
    );

    switch (result.kind) {
      case "not_found":
        return problem(
          404,
          "Service request not found",
          `No request with id "${params.requestId}".`,
        );
      case "version_conflict":
        return problem(
          409,
          "Version conflict",
          `Expected version ${payload.version} but current version is ${result.current.version}. Reload and try again.`,
        );
      case "invalid_transition":
        return problem(
          422,
          "Invalid status transition",
          `Cannot transition from "${result.from}" to "${payload.status}".`,
        );
      case "ok":
        return HttpResponse.json(result.data);
    }
  }),
];
