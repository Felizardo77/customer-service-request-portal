import { ServiceRequestPriority } from "@/modules/requests/@types/requests.types";

const LABELS: Record<ServiceRequestPriority, string> = {
  LOW: "Low",
  MEDIUM: "Medium",
  CRITICAL: "Critical",
  HIGH: "High",
};

const COLORS: Record<ServiceRequestPriority, string> = {
  LOW: "bg-slate-100 text-slate-600",
  MEDIUM: "bg-amber-100 text-amber-800",
  HIGH: "bg-orange-100 text-orange-800",
  CRITICAL: "bg-red-100 text-red-800",
};

export function PriorityBadge({
  priority,
}: {
  priority: ServiceRequestPriority;
}) {
  return (
    <span
      className={`rounded-full px-2 py-0.5 text-xs font-medium ${COLORS[priority]}`}
    >
      {LABELS[priority]}
    </span>
  );
}
