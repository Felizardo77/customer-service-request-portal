import { ServiceRequestStatus } from "../../../@types/requests.types";

const LABELS: Record<ServiceRequestStatus, string> = {
  OPEN: 'Aberto',
  IN_PROGRESS: 'Em progresso',
  RESOLVED: 'Resolvido',
  CLOSED: 'Fechado',
};

const COLORS: Record<ServiceRequestStatus, string> = {
  OPEN: 'bg-blue-100 text-blue-800',
  IN_PROGRESS: 'bg-amber-100 text-amber-800',
  RESOLVED: 'bg-emerald-100 text-emerald-800',
  CLOSED: 'bg-slate-100 text-slate-600',
};

export function StatusBadge({ status }: { status: ServiceRequestStatus }) {
  return (
    <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${COLORS[status]}`}>
      {LABELS[status]}
    </span>
  );
}
