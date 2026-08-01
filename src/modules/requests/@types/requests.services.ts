import { apiClient } from '../../../shared/lib/axios';
import type {
  CreateServiceRequestPayload,
  ListServiceRequestsParams,
  ServiceRequest,
  ServiceRequestPage,
  UpdateServiceRequestStatusPayload,
} from '../requests.types';

// Thin wrapper around the endpoints described in
// frontend-challenge-api_openapi.yaml. Keeping this isolated from the
// UI/query layer makes it easy to swap axios for fetch, or to generate
// this file from the spec later.

export async function listServiceRequests(
  params: ListServiceRequestsParams,
): Promise<ServiceRequestPage> {
  const { data } = await apiClient.get<ServiceRequestPage>('/requests', { params });
  return data;
}

export async function getServiceRequest(requestId: string): Promise<ServiceRequest> {
  const { data } = await apiClient.get<ServiceRequest>(`/requests/${requestId}`);
  return data;
}

export async function createServiceRequest(
  payload: CreateServiceRequestPayload,
): Promise<ServiceRequest> {
  const { data } = await apiClient.post<ServiceRequest>('/requests', payload);
  return data;
}

export async function updateServiceRequestStatus(
  requestId: string,
  payload: UpdateServiceRequestStatusPayload,
): Promise<ServiceRequest> {
  const { data } = await apiClient.patch<ServiceRequest>(
    `/requests/${requestId}/status`,
    payload,
  );
  return data;
}
