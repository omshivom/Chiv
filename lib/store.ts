// Tiny in-memory session store. This is a demo — no database, no persistence.
// Values live for the lifetime of the running server process, which is exactly
// what we want for a single walkthrough. Currently used to cache the Home feed
// suggestions so revisiting Home doesn't re-fire the (slower) Opus call.

type CacheEntry<T> = { value: T; at: number };

const cache = new Map<string, CacheEntry<unknown>>();

export function getCached<T>(key: string): T | undefined {
  return cache.get(key)?.value as T | undefined;
}

export function setCached<T>(key: string, value: T): void {
  cache.set(key, { value, at: Date.now() });
}

export function clearCached(key: string): void {
  cache.delete(key);
}
