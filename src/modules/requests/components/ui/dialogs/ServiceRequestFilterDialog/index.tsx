import { ServicesRequestsFilterParams } from "@/modules/requests/@types/FilterParams";
import { useServiceRequestsFilters } from "@/modules/requests/hooks/filters/useServiceRequestsFilters";
import BaseDialog from "@/shared/components/ui/dialogs/BaseDialog";
import ServiceRequestFiltersForm from "../../forms/ServiceRequestFilterForm";

interface ServicesRequestsFiltersDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  filters?: ServicesRequestsFilterParams;
  size?: "sm" | "md" | "lg";
}

export function ServicesRequestsFiltersDialog({
  open,
  onOpenChange,
  filters,
  size = "md",
}: ServicesRequestsFiltersDialogProps) {
  const { filters: urlFilters } = useServiceRequestsFilters();
  const effectiveFilters = filters ?? urlFilters;

  return (
    <BaseDialog
      open={open}
      onOpenChange={onOpenChange}
      size={size}
      showClose={false}
      title="Aplicar filtros"
    >
      <ServiceRequestFiltersForm
        initialFilters={effectiveFilters}
        onApplyChange={onOpenChange}
      />
    </BaseDialog>
  );
}
