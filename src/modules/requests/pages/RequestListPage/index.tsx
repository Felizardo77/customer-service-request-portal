import { useState, useEffect } from "react";
import GlobalErrorState from "@/shared/components/ui/States/GlobalErrorState";
import GlobalEmptyState from "@/shared/components/ui/States/GlobalEmptyState";
import { useServiceRequests } from "../../hooks/useServiceRequests";
import { useSearchParams } from "react-router-dom";
import {
  ListServiceRequestsParams,
  ServiceRequestPriority,
  ServiceRequestStatus,
} from "../../@types/requests.types";
import ServiceRequestsList from "./List";
import ServiceRequestsPageHeader from "./Header";
import { useDebounce } from "@/shared/hooks/useDebounce";
import { Spinner } from "@/shared/shadcn/components/ui/spinner";
import { ErrorFormatter } from "@/shared/api/formatters/errorFormatter";
import type { ApiError } from "@/mocks/utils/problem";
import type { AxiosError } from "axios";

export function RequestsListPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const page = Number(searchParams.get("page") ?? "1");

  const [searchInput, setSearchInput] = useState(
    () => searchParams.get("search") ?? "",
  );
  const debouncedSearch = useDebounce(searchInput, 400);

  useEffect(() => {
    const current = searchParams.get("search") ?? "";
    if (debouncedSearch === current) return;

    const next = new URLSearchParams(searchParams);
    if (debouncedSearch) {
      next.set("search", debouncedSearch);
    } else {
      next.delete("search");
    }
    next.delete("page");
    setSearchParams(next, { replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch]);

  const { data, meta, isLoading, isFetching, isError, error } =
    useServiceRequests({
      page,
      pageSize: 10,
      search: searchParams.get("search") ?? undefined,
      status: searchParams.get("status") as ServiceRequestStatus | undefined,
      priority: searchParams.get("priority") as
        | ServiceRequestPriority
        | undefined,
      sort:
        (searchParams.get("sort") as ListServiceRequestsParams["sort"]) ??
        "-createdAt",
    });

  function handlePageChange(newPageIndex: number) {
    const next = new URLSearchParams(searchParams);
    next.set("page", String(newPageIndex));
    setSearchParams(next);
  }

  const errorMessage =
    error instanceof Error
      ? ErrorFormatter.format(
          (error as AxiosError<ApiError>).response?.data ?? {
            title: error.message,
            status: String((error as AxiosError).response?.status ?? 0),
            detail: error.message,
          },
        )
      : "Erro inesperado.";

  return (
    <section>
      <h1 className="mb-4 text-xl font-semibold text-slate-900">
        Pedidos de assistência
      </h1>

      <ServiceRequestsPageHeader
        onSearchChange={setSearchInput}
        searchValue={searchInput}
      />

      {isLoading ? (
        <span
          role="status"
          className="min-h-screen flex justify-center items-center"
        >
          <Spinner />
        </span>
      ) : isError ? (
        <GlobalErrorState
          onReload={() => window.location.reload()}
          stateText={
            <p role="alert" className="text-foreground">
              {errorMessage}
            </p>
          }
        />
      ) : !data || data.length === 0 ? (
        <GlobalEmptyState />
      ) : (
        <ServiceRequestsList
          requests={data}
          isLoading={isFetching}
          meta={meta}
          onPageChange={handlePageChange}
        />
      )}
    </section>
  );
}
