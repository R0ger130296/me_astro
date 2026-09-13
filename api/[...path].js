import backend from '../backend/dist/serverless.js';

// Nest is compiled with tsc to preserve dependency injection decorator metadata.
export default async function handler(request, response) {
  return backend.handler(request, response);
}
