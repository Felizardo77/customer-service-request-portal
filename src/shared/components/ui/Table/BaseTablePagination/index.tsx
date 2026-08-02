import { Button } from "@/shared/shadcn/components/ui/button";
import { MdChevronLeft, MdChevronRight } from "react-icons/md";

interface BaseTablePaginationProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  table: any;
}

export default function BaseTablePagination({
  table,
}: BaseTablePaginationProps) {
  return (
    <div className="flex items-center gap-2">
      <Button
        variant="outline"
        size="sm"
        onClick={() => {
          table.previousPage();

        }}
        disabled={!table.getCanPreviousPage()}
      >
        <MdChevronLeft className="h-4 w-4" />
        Anterior
      </Button>
      <div className="text-sm text-muted-foreground">
        Página {table.getState().pagination.pageIndex + 1} de{" "}
        {table.getPageCount()}
      </div>
      <Button
        variant="outline"
        size="sm"
        onClick={() => {
          table.nextPage();
          console.log("Next")
        }}
        disabled={!table.getCanNextPage()}
        className="cursor-pointer"
      >
        Próxima
        <MdChevronRight className="h-4 w-4" />
      </Button>
    </div>
  );
}
