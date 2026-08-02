import { ServiceRequest } from "@/modules/requests/@types/requests.types";
import { ListServiceRequestsQuery } from "@/modules/requests/schemas/input/listServiceRequestsQuerySchema";

// Olny filter params
type FilterParams = Pick<ListServiceRequestsQuery, "search" | "status" | "priority">;

export function filterRequests(requests: ServiceRequest[], filters: FilterParams): ServiceRequest[] {
  const { search, status, priority } = filters;
  let result = [...requests];

  if (search) {
    const term = search.toLowerCase();
    result = result.filter(
      (r) =>
        r.title.toLowerCase().includes(term) ||
        r.requesterName.toLowerCase().includes(term)
    );
  }

  if (status) result = result.filter((r) => r.status === status);
  if (priority) result = result.filter((r) => r.priority === priority);

  return result;
}