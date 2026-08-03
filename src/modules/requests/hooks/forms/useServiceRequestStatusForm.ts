import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ServiceRequest } from "../../@types/requests.types";

export function useServiceRequestStatusForm(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  strategySchema: any,
  initialData?: ServiceRequest,
) {
  const form = useForm<typeof strategySchema>({
    resolver: zodResolver(strategySchema) as never,
    defaultValues: {
      status: "OPEN",
      version: 1,
    },
  });
  const { reset } = form;

  useEffect(() => {
    reset({
      status: initialData?.status ?? "OPEN",
      version: initialData?.version ?? 1,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialData]);

  return form;
}
