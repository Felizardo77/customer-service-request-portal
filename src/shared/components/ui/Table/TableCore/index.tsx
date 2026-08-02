/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import * as React from "react";
import {
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  getExpandedRowModel,
  getPaginationRowModel,
  useReactTable,
  ColumnDef,
  SortingState,
  ColumnFiltersState,
  VisibilityState,
  ExpandedState,
} from "@tanstack/react-table";

import { IoChevronDownSharp } from "react-icons/io5";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/shadcn/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/shared/shadcn/components/ui/dropdown-menu";
import { Button } from "@/shared/shadcn/components/ui/button";

interface TableCoreProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  emptyMessage?: string;
  renderSubComponent?: (row: TData) => React.ReactNode;
  showColumnVisibility?: boolean;
  children?: (props: {
    table: import("@tanstack/react-table").Table<TData>;
  }) => React.ReactNode;

  paginationState?: any;
  manualPagination?: boolean;
  pageCount?: number;
  onPaginationChange?: any;
  paginationRowModel?: any;
}

export default function TableCore<TData, TValue>({
  columns,
  data,
  emptyMessage = "Nenhum resultado encontrado.",
  renderSubComponent,
  showColumnVisibility = true,
  children,

  paginationState,
  manualPagination,
  pageCount,
  onPaginationChange,
  paginationRowModel,
}: TableCoreProps<TData, TValue>) {
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    [],
  );
  const [expanded, setExpanded] = React.useState<ExpandedState>({});
  const [columnVisibility, setColumnVisibility] =
    React.useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = React.useState({});

  const table = useReactTable({
    data,
    columns,

    manualPagination,
    pageCount,

    getPaginationRowModel: paginationRowModel ?? getPaginationRowModel(),

    initialState: {
      pagination: {
        pageIndex: 0,
        pageSize: paginationState?.pageSize ?? 10,
      },
    },

    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
      expanded,

      ...(paginationState && { pagination: paginationState }),
    },

    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    onExpandedChange: setExpanded,

    onPaginationChange: onPaginationChange ?? undefined,

    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getExpandedRowModel: getExpandedRowModel(),

    enableExpanding: !!renderSubComponent,
    getRowCanExpand: () => !!renderSubComponent,
  });

  return (
    <div className="w-full">
      {showColumnVisibility && (
        <div className="flex justify-end py-4">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="shadow-none font-normal">
                Colunas <IoChevronDownSharp className="ml-2 h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {table
                .getAllColumns()
                .filter((column) => column.getCanHide())
                .map((column) => {
                  const columnMeta = column.columnDef.meta as
                    | { label?: string }
                    | undefined;
                  const columnLabel = columnMeta?.label || column.id;

                  return (
                    <DropdownMenuCheckboxItem
                      key={column.id}
                      className="capitalize"
                      checked={column.getIsVisible()}
                      onCheckedChange={(value: any) =>
                        column.toggleVisibility(!!value)
                      }
                    >
                      {columnLabel}
                    </DropdownMenuCheckboxItem>
                  );
                })}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      )}

      <div className="rounded-md overflow-hidden border border-border">
        <Table>
          <TableHeader className="bg-background border-none">
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow
                key={headerGroup.id}
                className="hover:bg-background border-none"
              >
                {headerGroup.headers.map((header, index) => (
                  <TableHead
                    key={header.id}
                    className={`text-foreground/60 p-4 ${index === 0 ? "rounded-tl-md" : ""} ${
                      index === headerGroup.headers.length - 1
                        ? "rounded-tr-md"
                        : ""
                    }`}
                  >
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext(),
                        )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>

          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <React.Fragment key={row.id}>
                  <TableRow
                    data-state={row.getIsSelected() && "selected"}
                    className="border-b border-border last:border-0"
                  >
                    {row.getVisibleCells().map((cell) => (
                      <TableCell key={cell.id} className="p-4">
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext(),
                        )}
                      </TableCell>
                    ))}
                  </TableRow>

                  {row.getIsExpanded() && renderSubComponent && (
                    <TableRow className="bg-muted/40 border-b border-border">
                      <TableCell colSpan={row.getVisibleCells().length}>
                        <div className="p-4">
                          {renderSubComponent(row.original)}
                        </div>
                      </TableCell>
                    </TableRow>
                  )}
                </React.Fragment>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  {emptyMessage}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      {children && typeof children === "function"
        ? children({ table })
        : children}
      {/* Paginação */}
    </div>
  );
}
