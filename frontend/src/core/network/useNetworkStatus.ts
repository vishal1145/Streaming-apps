"use client";

import { useSyncExternalStore } from "react";
import { ONLINE, readConnectivity, subscribeToConnectivity } from "./connectivityStore";
import type { Connectivity } from "./types/connectivity";

function _readOnServer(): Connectivity {
  return ONLINE;
}

export function useNetworkStatus(): Connectivity {
  return useSyncExternalStore(subscribeToConnectivity, readConnectivity, _readOnServer);
}
