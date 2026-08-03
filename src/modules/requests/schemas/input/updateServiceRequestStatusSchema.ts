import z from "zod";

export const UpdateServiceRequestStatusSchema = z.object({
  status: z.enum(["OPEN", "IN_PROGRESS", "RESOLVED", "CLOSED"], {
    message: "Select a valid priority!",
  }),
  version: z.coerce.number().min(1, "Version is required!"),
  note: z.string().optional(),
});

export type TUpdateServiceRequestStatusPayload = z.input<
  typeof UpdateServiceRequestStatusSchema
>;
