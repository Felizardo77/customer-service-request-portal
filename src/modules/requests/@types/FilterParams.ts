import { ListServiceRequestsQuery } from "../schemas/input/listServiceRequestsQuerySchema";

export type ServicesRequestsFilterParams = Pick<ListServiceRequestsQuery, "search" | "status" | "priority">;
