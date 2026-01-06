// src/utils/perf.ts

const timers: Record<string, number> = {};

const now = (): number => {
  // Use high-resolution timer when available, fallback to Date.now()
  return (globalThis as any).performance?.now?.() ?? Date.now();
};

export const Perf = {
  start(label: string) {
    timers[label] = now();
    console.log(`[START] ${label}`);
  },

  end(label: string) {
    if (!timers[label]) {
      console.log(`No timer started for: ${label}`);
      return;
    }
    const duration = now() - timers[label];
    console.log(`[END] ${label}: ${duration.toFixed(2)} ms`);
    delete timers[label];
  },
};
