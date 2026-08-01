import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { describe, it, expect } from 'vitest';
import { RequestsListPage } from '../RequestsListPage';

function renderWithProviders(ui: React.ReactElement) {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>{ui}</BrowserRouter>
    </QueryClientProvider>,
  );
}

describe('RequestsListPage', () => {
  it('mostra os pedidos devolvidos pela API mockada', async () => {
    renderWithProviders(<RequestsListPage />);

    expect(await screen.findByText(/unable to access customer portal/i)).toBeInTheDocument();
  });
});
