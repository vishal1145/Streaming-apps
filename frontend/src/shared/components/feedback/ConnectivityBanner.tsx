"use client";

import { connectivityMessages, useNetworkStatus } from "@/core/network";
import { useLingeringVisibility } from "@/shared/hooks/useLingeringVisibility";

const _RECOVERY_NOTICE_MS = 3000;

export function ConnectivityBanner() {
  const { status } = useNetworkStatus();
  const isOffline = status === "offline";
  const isShown = useLingeringVisibility(isOffline, _RECOVERY_NOTICE_MS);

  if (!isShown || status === "serverDown") return null;
  const { title, body } = isOffline ? connectivityMessages.offline : connectivityMessages.online;

  return (
    <p
      role={isOffline ? "alert" : "status"}
      className="fixed inset-x-0 top-3 z-50 mx-auto w-fit rounded-full bg-strong px-4 py-2 text-sm text-inverse"
    >
      <b>{title}</b> {body}
    </p>
  );
}
