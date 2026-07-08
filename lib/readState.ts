"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

// Client-side "which emails have been opened" store for the demo. Opening an
// email's detail page marks it read (like Gmail), which drops its inbox row
// from bold to normal and decrements the unread count. Persisted to
// localStorage so it survives navigation and reloads across a walkthrough —
// same no-database spirit as lib/store.ts, just on the client where the
// interaction lives.
const KEY = "chiv:readEmails";
const listeners = new Set<() => void>();
let ids: Set<string> | null = null;
let version = 0;

function load(): Set<string> {
  if (ids) return ids;
  if (typeof window === "undefined") return (ids = new Set());
  try {
    const raw = window.localStorage.getItem(KEY);
    ids = new Set<string>(raw ? (JSON.parse(raw) as string[]) : []);
  } catch {
    ids = new Set();
  }
  return ids;
}

export function markEmailRead(id: string): void {
  const set = load();
  if (set.has(id)) return;
  set.add(id);
  version++;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(Array.from(set)));
  } catch {
    // best-effort — localStorage may be unavailable/full; read state is cosmetic
  }
  listeners.forEach((fn) => fn());
}

/**
 * Reset demo state back to the seed data — every email returns to unread and
 * inbox rows go bold again. Wired to the floating demo Reset button so a
 * presenter can re-run the walkthrough from a clean slate. Reactive: any
 * mounted subscriber (e.g. the inbox) updates immediately, no reload.
 */
export function resetDemoState(): void {
  ids = new Set();
  version++;
  try {
    window.localStorage.removeItem(KEY);
  } catch {
    // best-effort — nothing to clean up if storage is unavailable
  }
  listeners.forEach((fn) => fn());
}

function subscribe(fn: () => void): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

/**
 * Returns `isRead(id)`. The server render and the first client (hydration)
 * render report everything unread so the markup matches and React doesn't warn;
 * after mount the real localStorage state is applied, and any markEmailRead()
 * elsewhere re-renders every subscriber.
 */
export function useReadEmails(): { isRead: (id: string) => boolean } {
  useSyncExternalStore(
    subscribe,
    () => version,
    () => 0,
  );
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return { isRead: (id: string) => mounted && load().has(id) };
}
