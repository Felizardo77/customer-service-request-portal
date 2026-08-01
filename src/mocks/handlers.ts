import { ServiceRequest, ServiceRequestPage } from '@/modules/requests/@types/requests.types';
import { http, HttpResponse } from 'msw';

// Mock data mirrors the examples in frontend-challenge-api_openapi.yaml.
// TODO: expand with more fixtures and cover error paths (400/401/403/
// 404/409/422/500) as described in the README's "API-mocking approach"
// section, so components can be tested against every documented state.

const sampleRequests: ServiceRequest[] = [
  {
    id: 'REQ-1001',
    title: 'Unable to access customer portal',
    description: 'The customer receives "Account locked" after signing in with valid credentials.',
    category: 'Access',
    priority: 'HIGH',
    status: 'OPEN',
    requesterName: 'Example Customer',
    requesterEmail: 'customer@example.com',
    createdAt: '2026-02-10T08:15:00Z',
    updatedAt: '2026-02-10T08:15:00Z',
    version: 1,
  },
];

export const handlers = [
  http.get('*/requests', () => {
    const body: ServiceRequestPage = {
      items: sampleRequests,
      page: 1,
      pageSize: 10,
      total: sampleRequests.length,
      totalPages: 1,
    };
    return HttpResponse.json(body);
  }),

  http.get('*/requests/:requestId', ({ params }) => {
    const found = sampleRequests.find((r) => r.id === params.requestId);
    if (!found) {
      return HttpResponse.json(
        { title: 'Service request not found', status: 404 },
        { status: 404 },
      );
    }
    return HttpResponse.json(found);
  }),

  http.post('*/requests', async ({ request }) => {
    const payload = (await request.json()) as Partial<ServiceRequest>;
    const created: ServiceRequest = {
      id: 'REQ-2001',
      status: 'OPEN',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      version: 1,
      title: payload.title ?? '',
      description: payload.description ?? '',
      category: payload.category ?? '',
      priority: payload.priority ?? 'MEDIUM',
      requesterName: payload.requesterName ?? '',
      requesterEmail: payload.requesterEmail ?? '',
    };
    return HttpResponse.json(created, { status: 201 });
  }),

  http.patch('*/requests/:requestId/status', async ({ params, request }) => {
    const found = sampleRequests.find((r) => r.id === params.requestId);
    if (!found) {
      return HttpResponse.json(
        { title: 'Service request not found', status: 404 },
        { status: 404 },
      );
    }
    const payload = (await request.json()) as { status: ServiceRequest['status']; version: number };
    return HttpResponse.json({ ...found, status: payload.status, version: found.version + 1 });
  }),
];
