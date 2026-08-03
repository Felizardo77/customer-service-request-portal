import { useEffect, useState } from "react";
import { PiBroomLight } from "react-icons/pi";
import { twMerge } from "tailwind-merge";
import { useServiceRequestsFilters } from "@/modules/requests/hooks/filters/useServiceRequestsFilters";
import { ServicesRequestsFilterParams } from "@/modules/requests/@types/FilterParams";
import AppSelect from "@/shared/components/ui/inputs/Select";
import {
  ServiceRequestPriority,
  ServiceRequestStatus,
} from "@/modules/requests/@types/requests.types";
import AppButton from "@/shared/components/ui/AppButton";
import { priorityStatusesItems } from "@/modules/requests/constants/priorityStatusesItems";
import { requestStatusesItems } from "@/modules/requests/constants/requestStatusesItems";

interface ServiceRequestFiltersFormProps {
  className?: string;
  initialFilters?: ServicesRequestsFilterParams;
  onApplyChange?: (open: boolean) => void;
}

function createInitialFilters(
  filters: ServicesRequestsFilterParams,
): ServicesRequestsFilterParams {
  return {
    priority: filters.priority,
    status: filters.status,
  };
}

export default function ServiceRequestFiltersForm({
  className,
  initialFilters,
  onApplyChange,
}: ServiceRequestFiltersFormProps) {
  const allValue = "__all__";

  const { filters: urlFilters, setFilters } = useServiceRequestsFilters();
  const effectiveFilters = initialFilters ?? urlFilters;
  const [localFilters, setLocalFilters] =
    useState<ServicesRequestsFilterParams>(
      createInitialFilters(effectiveFilters),
    );

  useEffect(() => {
    setLocalFilters(createInitialFilters(effectiveFilters));
  }, [effectiveFilters]);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFilters(localFilters);
    if (onApplyChange) onApplyChange(false);
  }

  function handleClear() {
    const clearedFilters: ServicesRequestsFilterParams = {
      ...createInitialFilters(effectiveFilters),
      status: undefined,
      priority: undefined,
    };

    setLocalFilters(clearedFilters);
    setFilters(clearedFilters);
  }

  return (
    <form
      className={twMerge("flex flex-col gap-3", className)}
      onSubmit={handleSubmit}
    >
      <AppSelect
        label="Estado"
        placeholder="Estado do pedido"
        items={[{ value: "__all__", label: "Todos" }, ...requestStatusesItems]}
        value={localFilters.status ?? allValue}
        onValueChange={(value) =>
          setLocalFilters({
            ...localFilters,
            status:
              value === allValue ? undefined : (value as ServiceRequestStatus),
          })
        }
      />
      <AppSelect
        label="Prioridade"
        placeholder="Prioridade"
        items={[{ value: "__all__", label: "Todos" }, ...priorityStatusesItems]}
        value={localFilters.priority ?? allValue}
        onValueChange={(value) =>
          setLocalFilters({
            ...localFilters,
            priority:
              value === allValue
                ? undefined
                : (value as ServiceRequestPriority),
          })
        }
      />

      <div className="flex flex-col w-full gap-2">
        <AppButton type="submit" className="bg-primary">
          Aplicar filtros
        </AppButton>
        <AppButton type="button" variant="secondary" onClick={handleClear}>
          <PiBroomLight />
          Limpar
        </AppButton>
      </div>
    </form>
  );
}
