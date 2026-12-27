import { Toaster } from "sonner";

const _TOAST_DURATION_MS = 4000;

export function AppToaster() {
  return <Toaster position="top-right" theme="system" richColors closeButton duration={_TOAST_DURATION_MS} />;
}
