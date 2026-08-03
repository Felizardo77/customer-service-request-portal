import { setupServer } from 'msw/node';
import { handlers } from './handlers';

// Used by tests to mock the API in Node.
export const server = setupServer(...handlers);
