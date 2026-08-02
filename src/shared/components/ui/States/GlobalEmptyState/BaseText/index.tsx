export default function EmptyStateBaseText() {
  return (
    <div className="flex flex-col gap-1 mt-6 justify-center items-center text-center">
      <h3 className="text-2xl md:text-3xl font-bold">
        Não existem pedidos que correspondam aos filtros.
      </h3>
      <p className="text-sm md:text-md text-muted-foreground">
        Não existem pedidos que correspondam aos filtros. Altere os filtros e
        volte a tentar.
      </p>
    </div>
  );
}
