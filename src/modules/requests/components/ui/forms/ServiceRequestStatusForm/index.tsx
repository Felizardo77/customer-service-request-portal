import { twMerge } from "tailwind-merge";
import { Controller } from "react-hook-form";
import Input from "@/shared/components/ui/inputs/Input";
import FormErrorMessage from "@/shared/components/ui/forms/FormErrorMessage";
import AppTextArea from "@/shared/components/ui/inputs/AppTextArea";
import AppSelect from "@/shared/components/ui/inputs/Select";
import AppButton from "@/shared/components/ui/AppButton";
import { Spinner } from "@/shared/shadcn/components/ui/spinner";
import { ServiceRequestStatusFormStrategy } from "@/modules/requests/interfaces/ServiceRequestStatusFormStrategy";
import { requestStatusesItems } from "@/modules/requests/constants/requestStatusesItems";

interface ServiceRequestStatusFormProps {
  strategy: ServiceRequestStatusFormStrategy;
  className?: string;
}

export default function ServiceRequestStatusForm({
  strategy,
  className,
}: ServiceRequestStatusFormProps) {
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
      {/* Status */}
      {isFieldVisible("status") && (
        <div className="flex flex-col gap-2">
          <Controller
            name="status"
            control={control}
            render={({ field }) => (
              <AppSelect
                label="Estado"
                placeholder="Seleccionar estado"
                items={requestStatusesItems}
                defaultValue="OPEN"
                value={field.value ?? undefined}
                onValueChange={field.onChange}
                required={required_fields?.["status"]}
                disabled={isFieldDisabled("status")}
                triggerClassName="w-full"
              />
            )}
          />
          <FormErrorMessage message={errors?.status?.message as string} />
        </div>
      )}

      {/* Note */}
      {isFieldVisible("note") && (
        <div className="flex flex-col gap-2">
          <AppTextArea
            label="Comentarios"
            required={required_fields?.["note"]}
            placeholder="Descreva as suas alerações!"
            variant={fieldVariant}
            disabled={isFieldDisabled("note")}
            {...register("note")}
          />
          <FormErrorMessage message={errors?.note?.message as string} />
        </div>
      )}

      {/* Version */}
      {isFieldVisible("version") && (
        <div className="flex flex-col gap-2">
          <Input
            label="version"
            required={required_fields?.["version"]}
            variant={fieldVariant}
            placeholder="Versão"
            type="number"
            disabled={isFieldDisabled("version")}
            {...register("version")}
          />
          <FormErrorMessage message={errors?.version?.message as string} />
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
