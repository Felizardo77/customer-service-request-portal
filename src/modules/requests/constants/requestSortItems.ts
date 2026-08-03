import type { ListServiceRequestsParams } from "../@types/requests.types";

export interface SortItem {
  value: NonNullable<ListServiceRequestsParams["sort"]>;
  label: string;
}

export const requestSortItems: SortItem[] = [
  { value: "-createdAt", label: "Mais recentes primeiro" },
  { value: "createdAt", label: "Mais antigos primeiro" },
  { value: "-priority", label: "Prioridade: mais alta primeiro" },
  { value: "priority", label: "Prioridade: mais baixa primeiro" },
];
