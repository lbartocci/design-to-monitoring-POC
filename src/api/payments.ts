import { Router } from 'express';
import { randomHttpError, randomDelay } from '../utils/chaos.js';

const router = Router();

const pick = <T>(items: T[]): T => items[Math.floor(Math.random() * items.length)]!;

router.post('/authorize', async (_req, res) => {
  await randomDelay();
  const errorCode = randomHttpError();
  if (errorCode) {
    res.status(errorCode).json({ error: errorCode === 500 ? 'Internal server error' : 'Bad request' });
    return;
  }
  res.json({ authorization_result_code: pick([1, 2, 3]) });
});

export default router;
