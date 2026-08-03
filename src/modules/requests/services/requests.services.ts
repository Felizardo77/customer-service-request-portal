import { apiClient } from '../../../shared/lib/axios';
import { ListServiceRequestsParams, ServiceRequest, ServiceRequestDTO } from '../@types/requests.types';
import { TCreateServiceRequestPayload } from '../schemas/input/createServiceRequestSchema';
import { TUpdateServiceRequestStatusPayload } from '../schemas/input/updateServiceRequestStatusSchema';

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
  payload: TCreateServiceRequestPayload,
): Promise<ServiceRequest> {
  const { data } = await apiClient.post<ServiceRequest>('/requests', payload);
  return data;
}

export async function updateServiceRequestStatus(
  requestId: string,
  payload: TUpdateServiceRequestStatusPayload,
): Promise<ServiceRequest> {
  const { data } = await apiClient.patch<ServiceRequest>(
    `/requests/${requestId}/status`,
    payload,
  );
  return data;
}
