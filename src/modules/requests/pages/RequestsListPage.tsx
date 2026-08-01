import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useServiceRequests } from '../hooks/useServiceRequests';
import { StatusBadge } from '../components/StatusBadge';

// TODO: lift search/status/priority/sort/page into URL query params so
// filters survive refresh/back-navigation (e.g. via useSearchParams).
export function RequestsListPage() {
  const [page, setPage] = useState(1);
  const { data, isLoading, isError, error } = useServiceRequests({ page, pageSize: 10 });

  if (isLoading) return <p role="status">A carregar pedidos…</p>;

  if (isError) {
    return (
      <p role="alert" className="text-red-600">
        Não foi possível carregar os pedidos: {(error as Error).message}
      </p>
    );
  }

  if (!data || data.items.length === 0) {
    return <p className="text-slate-500">Não existem pedidos que correspondam aos filtros.</p>;
  }

  return (
    <section>
      <h1 className="mb-4 text-xl font-semibold text-slate-900">Pedidos de assistência</h1>
      {/* TODO: RequestFilters (search / status / priority / sort) */}
      <ul className="divide-y divide-slate-200 rounded-md border border-slate-200">
        {data.items.map((request) => (
          <li key={request.id} className="flex items-center justify-between gap-4 p-3">
            <Link to={`/requests/${request.id}`} className="font-medium text-slate-800 hover:underline">
              {request.title}
            </Link>
            <div className="flex items-center gap-3 text-sm text-slate-500">
              <span>{request.requesterName}</span>
              <StatusBadge status={request.status} />
            </div>
          </li>
        ))}
      </ul>
      {/* TODO: pagination controls using data.page / data.totalPages */}
      <div className="mt-4 flex gap-2">
        <button
          disabled={page <= 1}
          onClick={() => setPage((p) => p - 1)}
          className="rounded-md border border-slate-300 px-3 py-1 text-sm disabled:opacity-40"
        >
          Anterior
        </button>
        <button
          disabled={page >= data.totalPages}
          onClick={() => setPage((p) => p + 1)}
          className="rounded-md border border-slate-300 px-3 py-1 text-sm disabled:opacity-40"
        >
          Seguinte
        </button>
      </div>
    </section>
  );
}
