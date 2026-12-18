"use client";

import { useSyncExternalStore } from "react";

const noop = () => () => {};

/** Dynamic copyright year, resolved on the client so the page stays static. */
export function CurrentYear() {
  const year = useSyncExternalStore(
    noop,
    () => new Date().getFullYear(),
    () => null,
  );
  return <span suppressHydrationWarning>{year ?? "2026"}</span>;
}
