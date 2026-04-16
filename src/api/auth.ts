import { Router } from 'express';
import { randomHttpError, randomDelay } from '../utils/chaos.js';

const router = Router();

const pick = <T>(items: T[]): T => items[Math.floor(Math.random() * items.length)]!;

router.post('/register', async (_req, res) => {
  await randomDelay();
  const errorCode = randomHttpError();
  if (errorCode) {
    res.status(errorCode).json({ error: errorCode === 500 ? 'Internal server error' : 'Bad request' });
    return;
  }
  res.json({ registration_result_code: pick([1, 2, 3]) });
});

router.post('/verify', async (_req, res) => {
  await randomDelay();
  const errorCode = randomHttpError();
  if (errorCode) {
    res.status(errorCode).json({ error: errorCode === 500 ? 'Internal server error' : 'Bad request' });
    return;
  }
  res.json({ verification_result_code: pick([1, 2, 3]) });
});

router.get('/check-username', async (_req, res) => {
  await randomDelay();
  const errorCode = randomHttpError();
  if (errorCode) {
    res.status(errorCode).json({ error: errorCode === 500 ? 'Internal server error' : 'Bad request' });
    return;
  }
  res.json({ username_check_result_code: pick([1, 2]) });
});

router.post('/resend-token', async (_req, res) => {
  await randomDelay();
  const errorCode = randomHttpError();
  if (errorCode) {
    res.status(errorCode).json({ error: errorCode === 500 ? 'Internal server error' : 'Bad request' });
    return;
  }
  res.json({ resend_token_result_code: pick([1, 2]) });
});

export default router;
