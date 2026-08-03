import { getRequiredFieldsMap } from "@/shared/hooks/getSchemaRequiredFields";
import { ServiceRequestFormStrategy } from "../../interfaces/ServiceRequestFormStrategy";
import {
  CreateServiceRequestSchema,
  TCreateServiceRequestPayload,
} from "../../schemas/input/createServiceRequestSchema";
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
    title: "Criar novo pedido de assistência",
    buttonLabel: "Criar pedido",
    submitingLabel: "A criar pedido...",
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
        const { title, status } = error.response?.data || {};
        console.error(title + " status: " + status);
        setError("root", { message: title || "Erro interno do servidor" });
      }
    },
  };
}
