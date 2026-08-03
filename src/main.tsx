import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { QueryClientProvider } from "@tanstack/react-query";
import { AuthProvider } from "react-oidc-context";
import { Toaster } from "react-hot-toast";

import App from "./App";
import { oidcConfig } from "./auth/oidcConfig";
import { queryClient } from "./lib/queryClient";
import "./styles/index.css";

async function enableMocking() {
  // Only start the mock server when explicitly enabled, so the app can
  // also be pointed at a real backend just by flipping an env var.
  if (import.meta.env.VITE_USE_API_MOCKS !== "true") return;
  const { worker } = await import("./mocks/browser");
  return worker.start({ onUnhandledRequest: "bypass" });
}

enableMocking().then(() => {
  ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
    <>
      <AuthProvider {...oidcConfig}>
        <QueryClientProvider client={queryClient}>
          <BrowserRouter>
            <App />
          </BrowserRouter>
        </QueryClientProvider>
      </AuthProvider>
      <Toaster
        position="bottom-right"
        reverseOrder={false}
        toastOptions={{ duration: 2500 }}
      />
    </>,
  );
});
