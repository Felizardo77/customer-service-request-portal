import { useQuery } from '@tanstack/react-query';
import { listServiceRequests } from '../@types/requests.services';
import type { ListServiceRequestsParams } from '../@types/requests.types';

export function useServiceRequests(params: ListServiceRequestsParams) {
  return useQuery({
    queryKey: ['service-requests', params],
    queryFn: () => listServiceRequests(params),
  });
}
