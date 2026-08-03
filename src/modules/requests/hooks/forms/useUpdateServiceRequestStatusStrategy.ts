import { getRequiredFieldsMap } from "@/shared/hooks/getSchemaRequiredFields";
import { ServiceRequestStatusFormStrategy } from "../../interfaces/ServiceRequestStatusFormStrategy";
import { useServiceRequestStatusForm } from "./useServiceRequestStatusForm";
import {
  TUpdateServiceRequestStatusPayload,
  UpdateServiceRequestStatusSchema,
} from "../../schemas/input/updateServiceRequestStatusSchema";
import { useUpdateServiceRequestStatus } from "../mutations/useUpdateServiceRequestStatus";
import { ServiceRequest } from "../../@types/requests.types";

export function useUpdateServiceRequestStatusStrategy(
  request: ServiceRequest,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onSuccessChange?: any,
): ServiceRequestStatusFormStrategy {
  const form = useServiceRequestStatusForm(
    UpdateServiceRequestStatusSchema,
    request,
  );
  const { setError, reset } = form;
  const { mutateAsync } = useUpdateServiceRequestStatus(request.id, () => {
    reset();
    onSuccessChange();
  });

  return {
    title: "Actualizar estado do pedido",
    buttonLabel: "Salvar alterações",
    submitingLabel: "Salvando alterações...",
    schema: UpdateServiceRequestStatusSchema,
    form: form,
    required_fields: getRequiredFieldsMap(UpdateServiceRequestStatusSchema),
    form_states: { enabled: true, setEnabled: () => {} },
    onSubmit: async (data: TUpdateServiceRequestStatusPayload) => {
      try {
        await mutateAsync(data);
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
      } catch (error: any) {
        //Setar o error on from
        const { title } = error.response?.data || {};
        setError("root", { message: title || "Internal error on server" });
      }
    },
  };
}
