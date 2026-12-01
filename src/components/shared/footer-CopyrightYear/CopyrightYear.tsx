"use client";

import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

export default function CopyrightYear() {
  const year = useSyncExternalStore(
    emptySubscribe,
    () => new Date().getFullYear(), // Client snapshot
    () => 2026 // Server prerender snapshot
  );

  return <>{year}</>;
}
