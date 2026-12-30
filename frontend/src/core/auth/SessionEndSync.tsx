"use client";

import { useSessionEnd } from "./useSessionEnd";

export function SessionEndSync() {
  useSessionEnd();
  return null;
}
