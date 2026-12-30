import { toast } from "sonner";
import { toAppError } from "@/core/error-handling";
import { connectivityMessages, getStatus } from "@/core/network";
import type { NotifyOptions } from "@/shared/types";

function _toastOptions(options?: NotifyOptions) {
  if (!options) return undefined;
  return { description: options.description, duration: options.durationMs };
}

export const notify = {
  success(message: string, options?: NotifyOptions) {
    toast.success(message, _toastOptions(options));
  },
  error(message: string, options?: NotifyOptions) {
    toast.error(message, _toastOptions(options));
  },
  info(message: string, options?: NotifyOptions) {
    toast(message, _toastOptions(options));
  },
  fromError(error: unknown) {
    const appError = toAppError(error);
    const status = appError.kind === "network" ? getStatus() : "online";
    if (status === "offline") toast.error(connectivityMessages.actionNotSent);
    else if (status === "serverDown") toast.error(connectivityMessages.outcomeUnknown);
    else toast.error(appError.message);
  },
};
