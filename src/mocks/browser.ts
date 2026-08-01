import { setupWorker } from 'msw/browser';
import { handlers } from './handlers';

// Started conditionally from main.tsx when VITE_USE_API_MOCKS=true.
export const worker = setupWorker(...handlers);
