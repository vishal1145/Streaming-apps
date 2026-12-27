import { toast } from "sonner";
import type { NotifyOptions } from "@/shared/types";
import { readErrorMessage } from "./readErrorMessage";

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
  fromError(error: unknown, fallback?: string) {
    toast.error(readErrorMessage(error, fallback));
  },
};
