import client from 'prom-client';

// Standard NodeJS metrics (GC, Libuv, CPU)
client.collectDefaultMetrics({ prefix: 'node_backend_' });

// Custom Histogram for Request Latency
export const httpRequestTimer = new client.Histogram({
  name: 'http_request_duration_seconds',
  help: 'Duration of HTTP requests in seconds',
  labelNames: ['method', 'route', 'status_code'],
  buckets: [0.1, 0.3, 0.5, 0.7, 1, 3, 5] // Defined in seconds
});

export const register = client.register;