interface BaseSelectionRowProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  table: any;
}

export default function BaseSelectionRow({ table }: BaseSelectionRowProps) {
  return (
    <div className="text-sm text-muted-foreground">
      {table.getFilteredSelectedRowModel().rows.length > 0 && (
        <>
          {table.getFilteredSelectedRowModel().rows.length} de{" "}
          {table.getFilteredRowModel().rows.length} linha(s) selecionada(s).
        </>
      )}
    </div>
  );
}
