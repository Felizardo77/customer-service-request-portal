import {
  ServiceRequest,
} from "@/modules/requests/@types/requests.types";
import { http, HttpResponse } from "msw";
import { sampleRequests } from "./data/sampleRequests";
import { problem } from "./utils/problem";
import { filterRequests } from "./utils/filterRequests";
import { sortRequests } from "./utils/sortRequests";
import { paginateRequests } from "./utils/paginateRequests";
import { listServiceRequestsQuerySchema } from "@/modules/requests/schemas/input/listServiceRequestsQuerySchema";

// Mock data mirrors the examples in frontend-challenge-api_openapi.yaml.
// TODO: cover remaining error paths (401/403/409/422/500) as described
// in the README's "API-mocking approach" section.

export const handlers = [
  http.get("*/requests", ({ request }) => {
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

    const filtered = filterRequests(sampleRequests, {
      search,
      status,
      priority,
    });
    const sorted = sortRequests(filtered, sort);
    const responseBody = paginateRequests(sorted, page, pageSize);

    return HttpResponse.json(responseBody);
  }),

  http.get("*/requests/:requestId", ({ params }) => {
    const found = sampleRequests.find((r) => r.id === params.requestId);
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
    const payload = (await request.json()) as Partial<ServiceRequest>;
    const created: ServiceRequest = {
      id: "REQ-2001",
      status: "OPEN",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      version: 1,
      title: payload.title ?? "",
      description: payload.description ?? "",
      category: payload.category ?? "",
      priority: payload.priority ?? "MEDIUM",
      requesterName: payload.requesterName ?? "",
      requesterEmail: payload.requesterEmail ?? "",
    };
    return HttpResponse.json(created, { status: 201 });
  }),

  http.patch("*/requests/:requestId/status", async ({ params, request }) => {
    const found = sampleRequests.find((r) => r.id === params.requestId);
    if (!found) {
      return problem(
        404,
        "Service request not found",
        `No request with id "${params.requestId}".`,
      );
    }
    const payload = (await request.json()) as {
      status: ServiceRequest["status"];
      version: number;
    };
    return HttpResponse.json({
      ...found,
      status: payload.status,
      version: found.version + 1,
    });
  }),
];
