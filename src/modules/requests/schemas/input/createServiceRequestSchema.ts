import z from "zod";

export const CreateServiceRequestSchema = z.object({
  title: z.string().min(1, "O título é obrigatório!"),
  description: z.string().min(1, 'A descrição é obrigatória!'),
  category: z.string().min(1, "A categoria é obrigatória!"),
  priority: z
    .enum(["LOW", "MEDIUM", "HIGH", "CRITICAL"], {
      message: "Selecione uma prioridade válida!",
    }),
  requesterName: z.string().min(1, "O nome do cliente é obrigatório!"),
  requesterEmail: z.string().min(1, "O email do cliente é obrigatório!"),
});

export type TCreateServiceRequestPayload = z.input<typeof CreateServiceRequestSchema>;
