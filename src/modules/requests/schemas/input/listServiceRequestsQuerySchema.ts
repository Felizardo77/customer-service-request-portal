import { z } from "zod";

export const listServiceRequestsQuerySchema = z
  .object({
    search: z.string().trim().min(1).optional(),
    status: z.enum(["OPEN", "IN_PROGRESS", "RESOLVED", "CLOSED"]).optional(),
    priority: z.enum(["LOW", "MEDIUM", "HIGH", "CRITICAL"]).optional(),
    sort: z
      .enum([
        "createdAt",
        "-createdAt",
        "updatedAt",
        "-updatedAt",
        "priority",
        "-priority",
      ])
      .optional()
      .default("-createdAt"),
    page: z.coerce.number().int().positive().optional().default(1),
    pageSize: z.coerce.number().int().min(1).max(100).optional().default(10),
  })
  .strict();

export type ListServiceRequestsQuery = z.infer<
  typeof listServiceRequestsQuerySchema
>;
