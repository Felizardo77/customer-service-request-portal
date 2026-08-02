import GlobalErrorState from "@/shared/components/ui/States/GlobalErrorState";
import GlobalEmptyState from "@/shared/components/ui/States/GlobalEmptyState";
import { useServiceRequests } from "../../hooks/useServiceRequests";
import RequestsList from "./List";
import { useSearchParams } from "react-router-dom";
import {
  ListServiceRequestsParams,
  ServiceRequestPriority,
  ServiceRequestStatus,
} from "../../@types/requests.types";

export function RequestsListPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const page = Number(searchParams.get("page") ?? "1");

  const { data, meta, isLoading, isError, error } =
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

  if (isLoading) return <p role="status">A carregar pedidos…</p>;

  if (isError) {
    return (
      <GlobalErrorState
        onReload={() => window.location.reload()}
        stateText={
          <p role="alert" className="text-foreground">
            Não foi possível carregar os pedidos: {(error as Error).message}
          </p>
        }
      />
    );
  }

  function handlePageChange(newPageIndex: number) {
    const next = new URLSearchParams(searchParams);
    next.set("page", String(newPageIndex));
    setSearchParams(next);
  }

  if (!data || data.length === 0) {
    return <GlobalEmptyState />;
  }

  return (
    <section>
      <h1 className="mb-4 text-xl font-semibold text-slate-900">
        Pedidos de assistência
      </h1>

      <RequestsList
        requests={data}
        isLoading={isLoading}
        meta={meta}
        onPageChange={handlePageChange}
      />
    </section>
  );
}
