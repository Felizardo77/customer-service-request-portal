import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { describe, it, expect } from "vitest";
import { RequestsListPage } from "../RequestListPage";
import { server } from "@/mocks/server";
import { http } from "msw";
import { problem } from "@/mocks/utils/problem";

function renderWithProviders(ui: React.ReactElement) {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return render(
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>{ui}</BrowserRouter>
    </QueryClientProvider>,
  );
}

describe("RequestsListPage", () => {
  it("mostra uma mensagem de erro caso a API falhe", async () => {
    server.use(
      http.get("*/requests", () => {
        return problem(
          500,
          "Internal Server Error",
          "An unexpected server error occurred.",
        );
      }),
    );

    renderWithProviders(<RequestsListPage />);

    expect(
      await screen.findByText(/ocorreu um erro interno no servidor/i),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("button", { name: /tentar novamente/i }),
    ).toBeInTheDocument();
  });
});
