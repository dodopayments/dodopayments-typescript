// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

/** Waits for `ms` milliseconds, or until `signal` is aborted. */
export const sleep = (ms: number, signal?: AbortSignal | null) =>
  new Promise<void>((resolve) => {
    if (signal?.aborted) return resolve();
    const done = () => {
      clearTimeout(timer);
      signal?.removeEventListener('abort', done);
      resolve();
    };
    const timer = setTimeout(done, ms);
    signal?.addEventListener('abort', done);
  });
