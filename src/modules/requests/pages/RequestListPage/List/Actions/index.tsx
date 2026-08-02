"use client";
import { ServiceRequest } from "@/modules/requests/@types/requests.types";
import { Button } from "@/shared/shadcn/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/shared/shadcn/components/ui/dropdown-menu";
import { MoreHorizontal, MoreVertical } from "lucide-react";
import { useState } from "react";
import { AiFillEdit } from "react-icons/ai";

interface ServiceRequestActionsProps {
  request: ServiceRequest;
  orientation?: "vertical" | "horizontal";
}

export default function ServiceRequestActions({
  request,
  orientation,
}: ServiceRequestActionsProps) {
  const [openEdit, setOpenEdit] = useState<boolean>(false);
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
        <DropdownMenuContent align="end" className="min-w-30">
          <DropdownMenuLabel>Ações</DropdownMenuLabel>
          <DropdownMenuItem
            title={"Editar pedido"}
            className="cursor-pointer text-foreground hover:bg-foreground/10 bg-transparent bg-none transition-all duration-200"
            onClick={() => setOpenEdit(true)}
          >
            <AiFillEdit className="" /> Editar
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {/* <UpdateProductSheet
        product={product}
        open={openEdit}
        setOpen={setOpenEdit}
      /> */}
    </div>
  );
}