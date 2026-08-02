import type { ListServiceRequestsParams } from "../@types/requests.types";

export interface SortItem {
  value: NonNullable<ListServiceRequestsParams["sort"]>;
  label: string;
}

export const requestSortItems: SortItem[] = [
  { value: "-createdAt", label: "Newest first" },
  { value: "createdAt", label: "Oldest first" },
  { value: "-priority", label: "Priority: highest first" },
  { value: "priority", label: "Priority: lowest first" },
];
