import { getRequiredFieldsMap } from "@/shared/hooks/getSchemaRequiredFields";
import { ServiceRequestFormStrategy } from "../../interfaces/ServiceRequestFormStrategy";
import { CreateServiceRequestSchema, TCreateServiceRequestPayload } from "../../schemas/input/createServiceRequestSchema";
import { useCreateServiceRequest } from "../mutations/useCreateServiceRequest";
import { useServiceRequestForm } from "./useServiceRequestForm";

export function useCreateServiceRequestStrategy(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onSuccessChange?: any,
): ServiceRequestFormStrategy {
  const form = useServiceRequestForm(CreateServiceRequestSchema);
  const { setError, reset } = form;
  const { mutateAsync } = useCreateServiceRequest(reset, onSuccessChange);

  return {
    title: "Regist a new service request",
    buttonLabel: "Submit",
    submitingLabel: "Sumbitting...",
    schema: CreateServiceRequestSchema,
    form: form,
    required_fields: getRequiredFieldsMap(CreateServiceRequestSchema),
    form_states: { enabled: true, setEnabled: () => {} },
    onSubmit: async (data: TCreateServiceRequestPayload) => {
      try {
        await mutateAsync({ data });
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
      } catch (error: any) {
        //Setar o error on from
        const { field, message } = error.response?.data || {};
        if (field) {
          setError(field, { message });
        } else {
          setError("root", { message: message || "Internal error on server" });
        }
      }
    },
  };
}
