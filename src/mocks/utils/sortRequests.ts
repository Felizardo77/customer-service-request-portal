import {
  ServiceRequest,
} from "@/modules/requests/@types/requests.types";
import { ListServiceRequestsQuery } from "@/modules/requests/schemas/input/listServiceRequestsQuerySchema";

const PRIORITY_RANK: Record<ServiceRequest["priority"], number> = {
  LOW: 0,
  MEDIUM: 1,
  HIGH: 2,
  CRITICAL: 3,
};

export function sortRequests(
  requests: ServiceRequest[],
  sortQuery: ListServiceRequestsQuery["sort"],
): ServiceRequest[] {
  const descending = sortQuery?.startsWith("-");

  const field = (descending ? sortQuery?.slice(1) : sortQuery) as
    | "createdAt"
    | "updatedAt"
    | "priority";

  return [...requests].sort((a, b) => {
    const aValue = field === "priority" ? PRIORITY_RANK[a.priority] : a[field];
    const bValue = field === "priority" ? PRIORITY_RANK[b.priority] : b[field];

    if (aValue === bValue) return 0;

    const comparison = aValue > bValue ? 1 : -1;
    return descending ? -comparison : comparison;
  });
}
