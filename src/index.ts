import express from 'express';
import cors from 'cors';
import pino from 'pino';
import { errorHandler } from './middleware/errorHandler.js';
import { NotFoundError } from './types/errors.js';
import { register, httpRequestTimer } from './utils/metrics.js';
import checkoutRouter from './api/checkout.js';
import paymentsRouter from './api/payments.js';
import ordersRouter from './api/orders.js';
import authRouter from './api/auth.js';
import usersRouter from './api/users.js';

export const logger = pino({
  transport:
    process.env['NODE_ENV'] !== 'production'
      ? { target: 'pino-pretty', options: { colorize: true } }
      : undefined,
});

const app = express();
const PORT = process.env['PORT'] ?? 3000;

app.use(cors());
app.use(express.json());

// Middleware to measure every request
app.use((req, res, next) => {
  const end = httpRequestTimer.startTimer();
  res.on('finish', () => {
    end({
      method: req.method,
      route: req.baseUrl + (req.route?.path ?? req.path),
      status_code: res.statusCode
    });
  });
  next();
});

app.use('/api/checkout', checkoutRouter);
app.use('/api/payments', paymentsRouter);
app.use('/api/orders', ordersRouter);
app.use('/api/auth', authRouter);
app.use('/api/users', usersRouter);

app.get('/metrics', async (_req, res) => {
  res.setHeader('Content-Type', register.contentType);
  res.end(await register.metrics());
});


const toMB = (bytes: number) => parseFloat((bytes / 1024 / 1024).toFixed(2));

app.get('/health', (_req, res) => {
  const mem = process.memoryUsage();
  const cpu = process.cpuUsage();

  res.json({
    status: 'ok',
    memory: {
      rss: toMB(mem.rss),
      heapUsed: toMB(mem.heapUsed),
      heapTotal: toMB(mem.heapTotal),
      external: toMB(mem.external),
      unit: 'MB',
    },
    cpu: {
      user: parseFloat((cpu.user / 1000).toFixed(2)),
      system: parseFloat((cpu.system / 1000).toFixed(2)),
      unit: 'ms',
    },
  });
});

// 404 handler — must be after all routes
app.use((_req, _res, next) => {
  next(new NotFoundError('Route'));
});

app.use(errorHandler);

app.listen(PORT, () => {
  logger.info(`Server running on port ${PORT}`);
});

export default app;
