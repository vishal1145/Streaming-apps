"use client";

import { connectivityMessages, retryConnectionNow, useNetworkStatus } from "@/core/network";

export function ServerDownOverlay() {
  const { status } = useNetworkStatus();
  if (status !== "serverDown") return null;
  const { title, body, retry } = connectivityMessages.serverDown;

  return (
    <div role="alert" className="fixed inset-0 z-50 grid place-items-center bg-ground p-6 text-center">
      <div className="flex max-w-md flex-col items-center gap-5">
        <h2 className="font-display text-5xl uppercase">{title}</h2>
        <p className="text-lg text-soft">{body}</p>
        <button
          type="button"
          onClick={retryConnectionNow}
          className="h-11 cursor-pointer rounded-full bg-strong px-6 font-bold text-inverse focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          {retry}
        </button>
      </div>
    </div>
  );
}
