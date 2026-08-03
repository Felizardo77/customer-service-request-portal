import { useParams } from "react-router-dom";
import { useServiceRequest } from "../hooks/useServiceRequest";
import { StatusBadge } from "../components/ui/StatusBadge/StatusBadge";
import BreadcrumbComponent from "@/shared/components/ui/Breadcrumb";
import { PriorityBadge } from "../components/ui/PriorityBadge";
import ServiceRequestActions from "./RequestListPage/List/Actions";

export function RequestDetailPage() {
  const { requestId } = useParams<{ requestId: string }>();
  const { data, isLoading, isError } = useServiceRequest(requestId);

  if (isLoading) return <p role="status">A carregar pedido…</p>;
  if (isError || !data)
    return (
      <p role="alert" className="text-red-600">
        Pedido não encontrado.
      </p>
    );

  return (
    <section className="max-w-xl">
      <BreadcrumbComponent
        items={[
          { label: "Pedidos", href: "/" },
          { label: data.title, href: `/requests/${requestId}` },
        ]}
      />
      <div className="mb-3 flex items-center gap-3">
        <h1 className="text-xl font-semibold text-slate-900">{data.title}</h1>
        <StatusBadge status={data.status} />
        <ServiceRequestActions request={data} />
      </div>
      <p className="mb-4 text-slate-700">{data.description}</p>
      <dl className="grid grid-cols-[auto,1fr] gap-x-3 gap-y-1 text-sm">
        <dt className="text-slate-500">Cliente</dt>
        <dd className="text-slate-800">
          {data.requesterName} ({data.requesterEmail})
        </dd>
        <dt className="text-slate-500">Prioridade</dt>
        <dd className="text-slate-800">
          <PriorityBadge priority={data.priority} />
        </dd>
        <dt className="text-slate-500">Categoria</dt>
        <dd className="text-slate-800">{data.category}</dd>
      </dl>
    </section>
  );
}
