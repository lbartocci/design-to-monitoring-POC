import { Router } from 'express';
import { randomHttpError, randomDelay } from '../utils/chaos.js';

const router = Router();

const pick = <T>(items: T[]): T => items[Math.floor(Math.random() * items.length)]!;

router.post('/', async (_req, res) => {
  await randomDelay();
  const errorCode = randomHttpError();
  if (errorCode) {
    res.status(errorCode).json({ error: errorCode === 500 ? 'Internal server error' : 'Bad request' });
    return;
  }
  res.json({ order_creation_result_code: pick([100, 101, 102]) });
});

router.get('/status', async (_req, res) => {
  await randomDelay();
  const errorCode = randomHttpError();
  if (errorCode) {
    res.status(errorCode).json({ error: errorCode === 500 ? 'Internal server error' : 'Bad request' });
    return;
  }
  res.json({ order_status_result_code: pick([0, 1, 2, 3, 4]) });
});

export default router;
