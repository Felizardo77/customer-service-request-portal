import { useMutation, useQueryClient } from "@tanstack/react-query";
import { TUpdateServiceRequestStatusPayload } from "../../schemas/input/updateServiceRequestStatusSchema";
import { updateServiceRequestStatus } from "../../services/requests.services";

export function useUpdateServiceRequestStatus(
  requestId: string,
  onSuccessChange?: () => void,
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: TUpdateServiceRequestStatusPayload) =>
      updateServiceRequestStatus(requestId, payload),
    onSuccess: () => {
      // TODO: also handle 409 (version conflict) by re-fetching and
      // asking the user to retry against the latest version.
      if (onSuccessChange) onSuccessChange();
      queryClient.invalidateQueries({
        queryKey: ["service-request", requestId],
      });
      queryClient.invalidateQueries({ queryKey: ["service-requests"] });
    },
  });
}
