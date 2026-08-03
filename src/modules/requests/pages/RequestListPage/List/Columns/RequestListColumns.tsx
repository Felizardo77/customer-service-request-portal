import { ServiceRequest } from "@/modules/requests/@types/requests.types";
import { Button } from "@/shared/shadcn/components/ui/button";
import { Checkbox } from "@/shared/shadcn/components/ui/checkbox";
import { ColumnDef } from "@tanstack/react-table";
import { GoArrowDown, GoArrowUp } from "react-icons/go";
import ServiceRequestActions from "../Actions";
import { StatusBadge } from "@/modules/requests/components/ui/StatusBadge/StatusBadge";
import { format } from "date-fns";
import { pt } from "date-fns/locale";
import { PriorityBadge } from "@/modules/requests/components/ui/PriorityBadge";

export const ServiceRequestsColumns: ColumnDef<ServiceRequest>[] = [
  // Selection Column
  {
    id: "select",
    meta: { label: "Seleção" },
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && "indeterminate")
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Selecionar todos"
        className="w-4.5 h-4.5 rounded-sm"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Selecionar linha"
        className="w-4.5 h-4.5 rounded-sm"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },

  // Title Column
  {
    accessorFn: (row) => row?.title || "",
    id: "title",
    meta: { label: "Título" },
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          className="-ml-4 bg-transparent font-semibold"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Título
          {column.getIsSorted() === "asc" ? (
            <GoArrowUp className="ml-2 h-4 w-4" />
          ) : (
            <GoArrowDown className="ml-2 h-4 w-4" />
          )}
        </Button>
      );
    },
    cell: ({ row }) => (
      <div className="font-medium text-left whitespace-nowrap px-2">
        {row.original.title || "—"}
      </div>
    ),
  },

  // Client Column
  {
    accessorFn: (row) => row?.requesterName || "",
    id: "requesterName",
    meta: { label: "Cliente" },
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          className="-ml-4 bg-transparent font-semibold"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Cliente
          {column.getIsSorted() === "asc" ? (
            <GoArrowUp className="ml-2 h-4 w-4" />
          ) : (
            <GoArrowDown className="ml-2 h-4 w-4" />
          )}
        </Button>
      );
    },
    cell: ({ row }) => (
      <div className="font-medium text-left whitespace-nowrap px-2">
        {row.original.requesterName || "—"}
      </div>
    ),
  },

  // Category Column
  {
    accessorFn: (row) => row?.category || "",
    id: "category",
    meta: { label: "Categoria" },
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          className="-ml-4 bg-transparent font-semibold"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Categoria
          {column.getIsSorted() === "asc" ? (
            <GoArrowUp className="ml-2 h-4 w-4" />
          ) : (
            <GoArrowDown className="ml-2 h-4 w-4" />
          )}
        </Button>
      );
    },
    cell: ({ row }) => (
      <div className="font-medium text-left whitespace-nowrap px-2">
        {row.original.category || "—"}
      </div>
    ),
  },

  // Priority column
  {
    accessorFn: (row) => row?.priority || "",
    id: "priority",
    meta: { label: "Prioridade" },
    header: "Prioridade",
    cell: ({ row }) => {
      const priority = row.original?.priority;
      return (
        <div className="font-medium text-left whitespace-nowrap px-2">
          <PriorityBadge priority={priority} />
        </div>
      );
    },
  },

  // Status column
  {
    accessorFn: (row) => row?.status || "",
    id: "status",
    meta: { label: "Estado" },
    header: "Estado",
    cell: ({ row }) => {
      const status = row.original?.status;
      return (
        <div className="font-medium text-left whitespace-nowrap px-2">
          <StatusBadge status={status} />
        </div>
      );
    },
  },

  // CreatedAt column
  {
    accessorFn: (row) => row?.createdAt || "",
    id: "createdAt",
    meta: { label: "Criado em" },
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          className="-ml-4 bg-transparent font-semibold"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Criado em
          {column.getIsSorted() === "asc" ? (
            <GoArrowUp className="ml-2 h-4 w-4" />
          ) : (
            <GoArrowDown className="ml-2 h-4 w-4" />
          )}
        </Button>
      );
    },
    cell: ({ row }) => {
      const createdAt = row.original?.createdAt;
      return (
        <div className="font-medium text-left whitespace-nowrap px-2">
          {format(createdAt, "dd/MM/yyyy", {
            locale: pt,
          })}
        </div>
      );
    },
  },

  // Actions columns
  {
    id: "actions",
    enableHiding: false,
    cell: ({ row }) => {
      const request = row.original;
      return (
        <div className="flex justify-end pr-2">
          <ServiceRequestActions request={request} />
        </div>
      );
    },
  },
];
