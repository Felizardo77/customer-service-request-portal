import { apiClient } from '../../../shared/lib/axios';
import { CreateServiceRequestPayload, ListServiceRequestsParams, ServiceRequest, ServiceRequestDTO, UpdateServiceRequestStatusPayload } from '../@types/requests.types';

export async function listServiceRequests(
  params: ListServiceRequestsParams,
): Promise<ServiceRequestDTO> {
  const { data } = await apiClient.get<ServiceRequestDTO>('/requests', { params });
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
