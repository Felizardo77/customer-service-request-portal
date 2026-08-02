import {
  ServiceRequest,
  ServiceRequestDTO,
} from "@/modules/requests/@types/requests.types";
import { ListServiceRequestsQuery } from "@/modules/requests/schemas/input/listServiceRequestsQuerySchema";

export function paginateRequests(
  requests: ServiceRequest[],
  page: ListServiceRequestsQuery["page"],
  pageSize: ListServiceRequestsQuery["pageSize"],
): ServiceRequestDTO {
  const total = requests.length;
  const totalPages = Math.max(1, Math.ceil(total / (pageSize ?? 10)));
  const start = ((page ?? 1) - 1) * (pageSize ?? 10);
  const items = requests.slice(start, start + (pageSize ?? 10));

  return {
    items,
    meta: { page: page ?? 1, pageSize: pageSize ?? 10, total, totalPages },
  };
}
