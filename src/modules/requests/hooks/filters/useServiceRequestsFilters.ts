import { useCallback, useMemo } from "react";
import { useUrlParams } from "@/shared/hooks/useUrlParams";
import { ServicesRequestsFilterParams } from "../../@types/FilterParams";
import {
  ServiceRequestPriority,
  ServiceRequestStatus,
} from "../../@types/requests.types";

const QUERY_KEYS = {
  status: "status",
  priority: "priority",
} as const;

export function useServiceRequestsFilters() {
  const { getParam, setParams } = useUrlParams();

  const filters: ServicesRequestsFilterParams = useMemo(
    () => ({
      status: (getParam(QUERY_KEYS.status) as ServiceRequestStatus | null) ?? undefined,
      priority: (getParam(QUERY_KEYS.priority) as ServiceRequestPriority | null) ?? undefined,
    }),
    [getParam],
  );

  const setFilters = useCallback(
    (updates: Partial<ServicesRequestsFilterParams>) => {
      setParams({
        ...(Object.prototype.hasOwnProperty.call(updates, "status") && {
          [QUERY_KEYS.status]: updates.status,
        }),
        ...(Object.prototype.hasOwnProperty.call(updates, "priority") && {
          [QUERY_KEYS.priority]: updates.priority,
        }),
        page: undefined,
      });
    },
    [setParams],
  );

  return { filters, setFilters };
}