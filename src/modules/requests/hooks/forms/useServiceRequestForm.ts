import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ServiceRequest } from "../../@types/requests.types";

export function useServiceRequestForm(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  strategySchema: any,
  initialData?: ServiceRequest,
) {
  const form = useForm<typeof strategySchema>({
    resolver: zodResolver(strategySchema) as never,
    defaultValues: {
      title: undefined,
      description: undefined,
      category: undefined,
      priority: "LOW",
      requesterName: undefined,
      requesterEmail: undefined,
    },
  });
  const { reset } = form;

  useEffect(() => {
    reset({
      title: initialData?.title ?? undefined,
      description: initialData?.description ?? undefined,
      category: initialData?.category ?? undefined,
      priority: initialData?.priority ?? "LOW",
      requesterName: initialData?.requesterName,
      requesterEmail: initialData?.requesterEmail,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialData]);

  return form;
}
