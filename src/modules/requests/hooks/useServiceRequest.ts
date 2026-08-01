import { useQuery } from '@tanstack/react-query';
import { getServiceRequest } from '../@types/requests.services';

export function useServiceRequest(requestId: string | undefined) {
  return useQuery({
    queryKey: ['service-request', requestId],
    queryFn: () => getServiceRequest(requestId as string),
    enabled: Boolean(requestId),
  });
}
