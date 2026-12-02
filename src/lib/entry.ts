"use client";

import { useSyncExternalStore } from "react";

/**
 * A tiny shared flag: "the entry animation has cleared, page content may animate in".
 * The hero and headlines wait on it so they rise as the logo lands, not behind the cover.
 * It stays true for the rest of the visit, so later pages animate in straight away.
 */
let ready = false;
const listeners = new Set<() => void>();

export function markEntryReady() {
  if (ready) return;
  ready = true;
  listeners.forEach((notify) => notify());
}

export function useEntryReady() {
  return useSyncExternalStore(
    (notify) => {
      listeners.add(notify);
      return () => listeners.delete(notify);
    },
    () => ready,
    () => false,
  );
}
