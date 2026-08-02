import { useCallback, useMemo } from "react";
import { useUrlParams } from "@/shared/hooks/useUrlParams";
import { ListServiceRequestsParams } from "../../@types/requests.types";

const QUERY_KEY = "sort";
const DEFAULT_SORT: NonNullable<ListServiceRequestsParams["sort"]> =
  "-createdAt";

export function useServiceRequestsSort() {
  const { getParam, setParams } = useUrlParams();

  const sort = useMemo<NonNullable<ListServiceRequestsParams["sort"]>>(
    () =>
      (getParam(QUERY_KEY) as ListServiceRequestsParams["sort"]) ??
      DEFAULT_SORT,
    [getParam],
  );

  const setSort = useCallback(
    (value: ListServiceRequestsParams["sort"]) => {
      setParams({
        [QUERY_KEY]: value === DEFAULT_SORT ? undefined : value,
        page: undefined,
      });
    },
    [setParams],
  );

  return { sort, setSort };
}
