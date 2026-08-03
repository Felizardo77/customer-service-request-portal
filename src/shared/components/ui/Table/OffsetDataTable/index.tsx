import { ColumnDef, getPaginationRowModel } from "@tanstack/react-table";
import TableCore from "../TableCore";
import BaseSelectionRow from "../BaseSelectionRow";
import React, { useEffect } from "react";
// Importações corretas do React Router
import { useSearchParams } from "react-router-dom";
import Pagination from "../../Pagination";

interface OffsetDataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  pageIndex?: number;
  pageSize?: number;
  totalPages?: number;
  manualPagination?: boolean;
  onPageChange?: (page: number) => void;
  showColumnVisibility?: boolean;
  renderSubComponent?: (row: TData) => React.ReactNode;
  /** Query string key to sync current page (1-based). Defaults to `page`. */
  pageQueryParam?: string;
}

export default function OffsetDataTable<TData, TValue>({
  columns,
  data,
  pageIndex,
  pageSize = 10,
  totalPages,
  manualPagination = false,
  onPageChange,
  showColumnVisibility,
  renderSubComponent,
  pageQueryParam = "page",
}: OffsetDataTableProps<TData, TValue>) {

  const [searchParams, setSearchParams] = useSearchParams();

  const [pagination, setPagination] = React.useState(() => {
    try {
      const param = searchParams.get(pageQueryParam);
      const parsed = param ? Number.parseInt(param, 10) : NaN;
      if (!Number.isNaN(parsed)) {
        return { pageIndex: Math.max(0, parsed - 1), pageSize };
      }
    } catch (e) {
      // ignore
    }
    return { pageIndex: pageIndex ?? 0, pageSize };
  });

  // Sync URL -> pagination state on mount / URL change
  useEffect(() => {
    if (manualPagination) return;
    try {
      const param = searchParams.get(pageQueryParam);
      const parsed = param ? Number.parseInt(param, 10) : NaN;
      if (!Number.isNaN(parsed)) {
        const desiredIndex = Math.max(0, parsed - 1);
        setPagination((p) => (p.pageIndex !== desiredIndex ? { ...p, pageIndex: desiredIndex } : p));
      }
    } catch (e) {
      // ignore
    }
  }, [searchParams, pageQueryParam, manualPagination]);

  // Sync pagination state -> URL
  useEffect(() => {
    if (manualPagination) return;
    try {
      const currentPage = pagination.pageIndex + 1;
      const existing = searchParams.get(pageQueryParam);
      
      if ((existing ? Number(existing) : 1) === currentPage) return;

      // Cria uma nova instância para evitar mutação direta
      const newParams = new URLSearchParams(searchParams);

      if (currentPage === 1) {
        newParams.delete(pageQueryParam);
      } else {
        newParams.set(pageQueryParam, String(currentPage));
      }

      // Atualiza a URL usando o método nativo do React Router (com replace: true para imitar o Next.js)
      setSearchParams(newParams, { replace: true });
    } catch (e) {
      // ignore
    }
  }, [pagination.pageIndex, pageQueryParam, manualPagination, searchParams, setSearchParams]);

  return (
    <TableCore<TData, TValue>
      columns={columns}
      data={data}
      showColumnVisibility={showColumnVisibility}
      manualPagination={manualPagination}
      pageCount={manualPagination ? totalPages : undefined}
      paginationState={
        manualPagination ? { pageIndex: pageIndex ?? 0, pageSize } : pagination
      }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      onPaginationChange={manualPagination ? (updater: any) => {
        if (typeof updater === 'function') {
          const nextState = updater(manualPagination ? { pageIndex: pageIndex ?? 0, pageSize } : pagination);
          onPageChange?.(nextState.pageIndex);
        } else {
          onPageChange?.(updater.pageIndex);
        }
      } : setPagination}
      paginationRowModel={
        manualPagination ? undefined : getPaginationRowModel()
      }
      renderSubComponent={renderSubComponent}
    >
      {({ table }) => {
        const currentActivePage = manualPagination
          ? (pageIndex ?? 0) + 1
          : table.getState().pagination.pageIndex + 1;

        const totalCalculatedPages = manualPagination
          ? (totalPages ?? 0)
          : table.getPageCount();

        const handlePageChange = (targetPage: number) => {
          if (manualPagination) {
            onPageChange?.(targetPage);
          } else {
            table.setPageIndex(targetPage - 1);
          }
        };

        return (
          <div className="flex items-center justify-between pt-4">
            <BaseSelectionRow table={table} />

            <div>
              {totalCalculatedPages > 1 && (
                <Pagination
                  currentPage={currentActivePage}
                  totalPages={totalCalculatedPages}
                  onPageChange={handlePageChange}
                />
              )}
            </div>
          </div>
        );
      }}
    </TableCore>
  );
}