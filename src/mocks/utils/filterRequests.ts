import { ServicesRequestsFilterParams } from "@/modules/requests/@types/FilterParams";
import { ServiceRequest } from "@/modules/requests/@types/requests.types";

export function filterRequests(requests: ServiceRequest[], filters: ServicesRequestsFilterParams): ServiceRequest[] {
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