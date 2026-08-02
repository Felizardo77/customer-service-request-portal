import z from "zod";

export const CreateServiceRequestSchema = z.object({
  title: z.string().min(1, "Title is required!"),
  description: z.string().min(1, 'Description is required!'),
  category: z.string().min(1, "Category is required!"),
  priority: z
    .enum(["LOW", "MEDIUM", "HIGH", "CRITICAL"], {
      message: "Select a valid priority!",
    }),
  requesterName: z.string().min(1, "Requester name is required!"),
  requesterEmail: z.string().min(1, "Requester email is required!"),
});

export type TCreateServiceRequestPayload = z.input<typeof CreateServiceRequestSchema>;
