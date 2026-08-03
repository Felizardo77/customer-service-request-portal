
export default function ErrorStateBaseText() {
  return (
    <div className="flex flex-col gap-1 mt-6 justify-center items-center text-center">
      <h3 className="text-2xl md:text-3xl font-bold">
        Ocorreu um erro ao carregar os dados
      </h3>
      <p className="text-sm md:text-md text-muted-foreground">
        Não foi possível obter as informações no momento. Verifique a sua
        ligação ou tente novamente dentro de instantes.
      </p>
    </div>
  );
}
