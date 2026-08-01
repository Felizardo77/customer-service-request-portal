import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateServiceRequestStatus } from '../@types/requests.services';
import type { UpdateServiceRequestStatusPayload } from '../@types/requests.types';

export function useUpdateServiceRequestStatus(requestId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: UpdateServiceRequestStatusPayload) =>
      updateServiceRequestStatus(requestId, payload),
    onSuccess: () => {
      // TODO: also handle 409 (version conflict) by re-fetching and
      // asking the user to retry against the latest version.
      queryClient.invalidateQueries({ queryKey: ['service-request', requestId] });
      queryClient.invalidateQueries({ queryKey: ['service-requests'] });
    },
  });
}
