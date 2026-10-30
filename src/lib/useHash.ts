"use client";

import { useSyncExternalStore } from "react";

// The current URL hash without "#", kept in sync with navigation.
function subscribe(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

export function useHash() {
  return useSyncExternalStore(
    subscribe,
    () => decodeURIComponent(window.location.hash.slice(1)),
    () => ""
  );
}
