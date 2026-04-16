const rand = () => Math.random();

// ~10% chance of a 500, ~15% chance of a 400
export const randomHttpError = (): 400 | 500 | null => {
  const r = rand();
  if (r < 0.10) return 500;
  if (r < 0.25) return 400;
  return null;
};

// 70% chance of no delay, otherwise 100–2000 ms
export const randomDelay = (): Promise<void> => {
  if (rand() < 0.70) return Promise.resolve();
  const ms = Math.floor(rand() * 1900) + 100;
  return new Promise(resolve => setTimeout(resolve, ms));
};
