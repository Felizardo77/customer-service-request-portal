import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  ListServiceRequestsParams,
  ServiceRequest,
} from "../@types/requests.types";
import { listServiceRequests } from "../services/requests.services";
import { ListMetadata } from "@/shared/@types/ListMetadata";

export function useServiceRequests(params: ListServiceRequestsParams) {
  const queryClient = useQueryClient();
  const query = useQuery({
    queryKey: ["service-requests", params],
    queryFn: () => listServiceRequests(params),
  });

  const requestsItems: ServiceRequest[] | undefined = query?.data?.items;
  const meta: ListMetadata | undefined = query?.data?.meta;

  const onReloadRequests = () => {
    queryClient.invalidateQueries({
      queryKey: ["service-requests", params],
    });
  };

  return { ...query, data: requestsItems, meta: meta, onReloadRequests };
}
