import type { ServiceRequest } from "@/modules/requests/@types/requests.types";
import { sampleRequests } from "../data/sampleRequests";

const STORAGE_KEY = "msw:service-requests";

/**
 * Persiste os pedidos em sessionStorage para simular uma base de dados
 * real durante o desenvolvimento: criar/atualizar um pedido reflete-se
 * na listagem, e sobrevive a navegação entre páginas (mas não a um
 * refresh completo de sessão/aba nova, que é o comportamento esperado
 * de sessionStorage — se quiseres persistência entre sessões, troca
 * para localStorage).
 */
function readStore(): ServiceRequest[] {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) {
      writeStore(sampleRequests);
      return [...sampleRequests];
    }
    return JSON.parse(raw) as ServiceRequest[];
  } catch {
    // sessionStorage indisponível (ex: ambiente de testes sem DOM) ou
    // conteúdo corrompido — cai para os dados de seed em memória.
    return [...sampleRequests];
  }
}

function writeStore(requests: ServiceRequest[]): void {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(requests));
  } catch {
    // Ignora silenciosamente — não é crítico para o mock funcionar.
  }
}

export function getAllRequests(): ServiceRequest[] {
  return readStore();
}

export function getRequestById(id: string): ServiceRequest | undefined {
  return readStore().find((r) => r.id === id);
}

function nextRequestId(requests: ServiceRequest[]): string {
  const maxNumber = requests.reduce((max, r) => {
    const match = /^REQ-(\d+)$/.exec(r.id);
    const n = match ? Number(match[1]) : 0;
    return Math.max(max, n);
  }, 0);
  return `REQ-${maxNumber + 1}`;
}

export interface CreateRequestInput {
  title: string;
  description: string;
  category: string;
  priority: ServiceRequest["priority"];
  requesterName: string;
  requesterEmail: string;
}

export function createRequest(input: CreateRequestInput): ServiceRequest {
  const requests = readStore();
  const now = new Date().toISOString();

  const created: ServiceRequest = {
    id: nextRequestId(requests),
    status: "OPEN",
    createdAt: now,
    updatedAt: now,
    version: 1,
    ...input,
  };

  writeStore([...requests, created]);
  return created;
}

export type UpdateStatusResult =
  | { kind: "ok"; data: ServiceRequest }
  | { kind: "not_found" }
  | { kind: "version_conflict"; current: ServiceRequest }
  | { kind: "invalid_transition"; from: ServiceRequest["status"] };

const VALID_TRANSITIONS: Record<ServiceRequest["status"], ServiceRequest["status"][]> = {
  OPEN: ["IN_PROGRESS", "CLOSED"],
  IN_PROGRESS: ["RESOLVED", "OPEN"],
  RESOLVED: ["CLOSED", "IN_PROGRESS"],
  CLOSED: [],
};

export function updateRequestStatus(
  id: string,
  nextStatus: ServiceRequest["status"],
  expectedVersion: number,
): UpdateStatusResult {
  const requests = readStore();
  const index = requests.findIndex((r) => r.id === id);

  if (index === -1) return { kind: "not_found" };

  const current = requests[index];

  if (current.version !== expectedVersion) {
    return { kind: "version_conflict", current };
  }

  if (!VALID_TRANSITIONS[current.status].includes(nextStatus)) {
    return { kind: "invalid_transition", from: current.status };
  }

  const updated: ServiceRequest = {
    ...current,
    status: nextStatus,
    version: current.version + 1,
    updatedAt: new Date().toISOString(),
  };

  const next = [...requests];
  next[index] = updated;
  writeStore(next);

  return { kind: "ok", data: updated };
}

export function resetStore(): void {
  writeStore(sampleRequests);
}