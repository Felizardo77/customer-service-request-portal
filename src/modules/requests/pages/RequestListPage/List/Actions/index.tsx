"use client";
import { ServiceRequest } from "@/modules/requests/@types/requests.types";
import UpdateRequestStatusDialog from "@/modules/requests/components/ui/dialogs/UpdateRequestStatusDialog";
import { Button } from "@/shared/shadcn/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/shared/shadcn/components/ui/dropdown-menu";
import {
  EyeIcon,
  MoreHorizontal,
  MoreVertical,
  RefreshCcw,
} from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

interface ServiceRequestActionsProps {
  request: ServiceRequest;
  orientation?: "vertical" | "horizontal";
}

export default function ServiceRequestActions({
  request,
  orientation,
}: ServiceRequestActionsProps) {
  const [openUpdateStatus, setOpenUpdateStatus] = useState<boolean>(false);
  const navigate = useNavigate();
  return (
    <div>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="h-8 w-8 p-0">
            <span className="sr-only">Abrir menu</span>
            {orientation === "horizontal" ? (
              <MoreHorizontal className="h-4 w-4" />
            ) : (
              <MoreVertical className="h-4 w-4" />
            )}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="min-w-40">
          <DropdownMenuLabel>Ações</DropdownMenuLabel>
          <DropdownMenuItem
            title={"Actualizar estado"}
            className="cursor-pointer text-foreground hover:bg-foreground/10 bg-transparent bg-none transition-all duration-200"
            onClick={() => setOpenUpdateStatus(true)}
          >
            <RefreshCcw className="" /> Actualizar Estado
          </DropdownMenuItem>
          <DropdownMenuItem
            title={"Actualizar estado"}
            className="cursor-pointer text-foreground hover:bg-foreground/10 bg-transparent bg-none transition-all duration-200"
            onClick={() => navigate(`/requests/${request.id}`)}
          >
            <EyeIcon className="" />
            Ver detalhes
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <UpdateRequestStatusDialog
        initialData={request}
        open={openUpdateStatus}
        setOpen={setOpenUpdateStatus}
      />
    </div>
  );
}
