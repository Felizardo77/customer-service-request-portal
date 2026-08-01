import { useNavigate } from 'react-router-dom';
import { useCreateServiceRequest } from '../hooks/useCreateServiceRequest';

// TODO: build the real form with react-hook-form + zod validation
// (title 3-120 chars, description 10-2000 chars, category 2-50 chars,
// requesterName 2-100 chars, requesterEmail valid email, priority enum).
export function NewRequestPage() {
  const navigate = useNavigate();
  const { mutate, isPending, isError, error } = useCreateServiceRequest();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // TODO: gather real form values instead of this placeholder payload.
    mutate(
      {
        title: '',
        description: '',
        category: '',
        priority: 'MEDIUM',
        requesterName: '',
        requesterEmail: '',
      },
      { onSuccess: (created) => navigate(`/requests/${created.id}`) },
    );
  }

  return (
    <section className="max-w-lg">
      <h1 className="mb-4 text-xl font-semibold text-slate-900">Novo pedido de assistência</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {/* TODO: form fields */}
      </form>
      {isPending && <p role="status" className="mt-3 text-slate-500">A criar pedido…</p>}
      {isError && (
        <p role="alert" className="mt-3 text-red-600">
          Erro ao criar pedido: {(error as Error).message}
        </p>
      )}
    </section>
  );
}
