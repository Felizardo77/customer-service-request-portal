import { ServiceRequest } from "@/modules/requests/@types/requests.types";
import BaseDialog from "@/shared/components/ui/dialogs/BaseDialog";
import { useUpdateServiceRequestStatusStrategy } from "@/modules/requests/hooks/forms/useUpdateServiceRequestStatusStrategy";
import ServiceRequestStatusForm from "../../forms/ServiceRequestStatusForm";

interface UpdateRequestStatusDialogProps {
  initialData: ServiceRequest;
  open: boolean;
  setOpen: (open: boolean) => void;
}

export default function UpdateRequestStatusDialog({
  initialData,
  open,
  setOpen,
}: UpdateRequestStatusDialogProps) {
  //const { data: campaign, isLoading } = useGetCampaign(campaignId, open);
  const strategy = useUpdateServiceRequestStatusStrategy(initialData, () =>
    setOpen(false),
  );

  return (
    <BaseDialog
      open={open}
      onOpenChange={setOpen}
      title={strategy?.title}
      description=""
      size="sm"
      showClose={false}
    >
      <ServiceRequestStatusForm strategy={strategy} />
    </BaseDialog>
  );
}
