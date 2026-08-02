import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createServiceRequest } from "../../services/requests.services";
import { TCreateServiceRequestPayload } from "../../schemas/input/createServiceRequestSchema";
import toast from "react-hot-toast";

export function useCreateServiceRequest(
  reset?: () => void,
  onSuccessChange?: () => void,
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (variables: { data: TCreateServiceRequestPayload }) => {
      return createServiceRequest(variables.data);
    },
    onSuccess: () => {
      toast.success("Client request added successfuly!");
      if (reset) reset();
      if (onSuccessChange) onSuccessChange();
      queryClient.invalidateQueries({ queryKey: ["service-requests"] });
    },
  });
}
