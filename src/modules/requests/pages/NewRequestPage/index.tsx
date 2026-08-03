import { useCreateServiceRequestStrategy } from "../../hooks/forms/useCreateServiceRequestStrategy";
import ServiceRequestForm from "../../components/ui/forms/ServiceRequestForm";
import BreadcrumbComponent from "@/shared/components/ui/Breadcrumb";
import { useNavigate } from "react-router-dom";

export function NewRequestPage() {
  const navigate = useNavigate();
  const strategy = useCreateServiceRequestStrategy(() => navigate("/"));
  return (
    <section className="flex w-full min-h-screen">
      <section className="flex flex-col justify-center w-120 mx-auto">
        <BreadcrumbComponent
          items={[
            { label: "Pedidos", href: "/" },
            { label: "Criar pedido", href: "/requests/new" },
          ]}
        />
        <h1 className="mb-4 text-xl font-semibold text-slate-900">
          Novo pedido de assistência
        </h1>
        <ServiceRequestForm className="w-full" strategy={strategy} />
      </section>
    </section>
  );
}
