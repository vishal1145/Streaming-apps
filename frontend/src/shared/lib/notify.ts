import { useToastStore } from "./toastStore";

const _TOAST_STAYS_MS = 3200;
let _lastToastId = 0;

export function notify(text: string): void {
  _lastToastId += 1;
  const toastId = _lastToastId;
  useToastStore.getState().add({ id: toastId, text });
  setTimeout(() => useToastStore.getState().remove(toastId), _TOAST_STAYS_MS);
}
