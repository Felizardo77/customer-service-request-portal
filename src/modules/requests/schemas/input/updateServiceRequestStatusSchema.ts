import z from "zod";

export const UpdateServiceRequestStatusSchema = z.object({
  status: z.enum(["OPEN", "IN_PROGRESS", "RESOLVED", "CLOSED"], {
    message: "Selecione um estado válido!",
  }),
  version: z.coerce.number().min(1, "A versão é obrigatória!"),
  note: z.string().optional(),
});

export type TUpdateServiceRequestStatusPayload = z.input<
  typeof UpdateServiceRequestStatusSchema
>;
