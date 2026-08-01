import { setupServer } from 'msw/node';
import { handlers } from './handlers';

// Used by tests (see tests/setup.ts) to mock the API in Node/jsdom.
export const server = setupServer(...handlers);
