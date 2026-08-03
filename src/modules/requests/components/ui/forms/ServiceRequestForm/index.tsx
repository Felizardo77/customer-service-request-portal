import { twMerge } from "tailwind-merge";
import { Controller } from "react-hook-form";
import { ServiceRequestFormStrategy } from "@/modules/requests/interfaces/ServiceRequestFormStrategy";
import Input from "@/shared/components/ui/inputs/Input";
import FormErrorMessage from "@/shared/components/ui/forms/FormErrorMessage";
import AppTextArea from "@/shared/components/ui/inputs/AppTextArea";
import AppSelect from "@/shared/components/ui/inputs/Select";
import { priorityStatusesItems } from "@/modules/requests/constants/priorityStatusesItems";
import AppButton from "@/shared/components/ui/AppButton";
import { Spinner } from "@/shared/shadcn/components/ui/spinner";

interface ServiceRequestFormProps {
  strategy: ServiceRequestFormStrategy;
  className?: string;
}

export default function ServiceRequestForm({
  strategy,
  className,
}: ServiceRequestFormProps) {
  const {
    required_fields,
    disabled_fields,
    visible_fields,
    form_states,
    buttonLabel,
    submitingLabel,
    onSubmit,
    form,
  } = strategy;

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = form;

  const isFieldDisabled = (fieldName: string) => {
    return !form_states?.enabled || !!disabled_fields?.[fieldName];
  };

  const isFieldVisible = (fieldName: string) => {
    if (!visible_fields) return true;
    return visible_fields[fieldName] !== false;
  };

  const fieldVariant = !form_states?.enabled ? "ghost" : "default";

  return (
    <form
      className={twMerge("flex flex-col gap-4 w-full mx-auto", className)}
      onSubmit={handleSubmit(onSubmit)}
    >
      {/* Title */}
      {isFieldVisible("title") && (
        <div className="flex flex-col gap-2">
          <Input
            label="Título"
            required={required_fields?.["title"]}
            variant={fieldVariant}
            placeholder="Título do pedido do cliente"
            disabled={isFieldDisabled("title")}
            {...register("title")}
          />
          <FormErrorMessage message={errors.title?.message as string} />
        </div>
      )}

      {/* Description */}
      {isFieldVisible("description") && (
        <div className="flex flex-col gap-2">
          <AppTextArea
            label="Descrição"
            required={required_fields?.["description"]}
            placeholder="Descreva aqui o pedido do cliente"
            variant={fieldVariant}
            disabled={isFieldDisabled("description")}
            {...register("description")}
          />
          <FormErrorMessage message={errors.description?.message as string} />
        </div>
      )}

      {/* Category */}
      {isFieldVisible("Category") && (
        <div className="flex flex-col gap-2">
          <Input
            label="Categoria"
            required={required_fields?.["category"]}
            variant={fieldVariant}
            placeholder="Categoria"
            disabled={isFieldDisabled("category")}
            {...register("category")}
          />
          <FormErrorMessage message={errors.category?.message as string} />
        </div>
      )}

      {/* Priority */}
      {isFieldVisible("priority") && (
        <div className="flex flex-col gap-2">
          <Controller
            name="priority"
            control={control}
            render={({ field }) => (
              <AppSelect
                label="Prioridade do pedido"
                placeholder="Selecione a prioridade do pedido"
                items={priorityStatusesItems}
                defaultValue="LOW"
                value={field.value ?? undefined}
                onValueChange={field.onChange}
                required={required_fields?.["priority"]}
                disabled={isFieldDisabled("priority")}
                triggerClassName="w-full"
              />
            )}
          />
          <FormErrorMessage message={errors.priority?.message as string} />
        </div>
      )}

      {/* Requester name */}
      {isFieldVisible("requesterName") && (
        <div className="flex flex-col gap-2">
          <Input
            label="Nome do cliente"
            required={required_fields?.["requesterName"]}
            variant={fieldVariant}
            placeholder="Nome do cliente"
            disabled={isFieldDisabled("requesterName")}
            {...register("requesterName")}
          />
          <FormErrorMessage
            message={errors?.requesterName?.message as string}
          />
        </div>
      )}

      {/* Requester email */}
      {isFieldVisible("requesterEmail") && (
        <div className="flex flex-col gap-2">
          <Input
            label="Email do cliente"
            required={required_fields?.["requesterEmail"]}
            variant={fieldVariant}
            placeholder="Email do cliente"
            disabled={isFieldDisabled("requesterEmail")}
            {...register("requesterEmail")}
          />
          <FormErrorMessage
            message={errors?.requesterEmail?.message as string}
          />
        </div>
      )}

      <AppButton
        type="submit"
        variant={!form_states?.enabled ? "ghost" : "default"}
        disabled={!form_states?.enabled || isSubmitting}
        className="w-full mt-2"
      >
        {isSubmitting ? (
          <span className="flex gap-2 items-center justify-center">
            <Spinner />
            {submitingLabel}
          </span>
        ) : (
          <>{buttonLabel}</>
        )}
      </AppButton>

      <FormErrorMessage message={errors.root?.message} />
    </form>
  );
}
