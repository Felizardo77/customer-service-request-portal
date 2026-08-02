import { apiClient } from '../../../shared/lib/axios';
import { ListServiceRequestsParams, ServiceRequest, ServiceRequestDTO, UpdateServiceRequestStatusPayload } from '../@types/requests.types';
import { TCreateServiceRequestPayload } from '../schemas/input/createServiceRequestSchema';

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
  console.log(data)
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
