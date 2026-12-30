const _BUTTON_KEYS = [" ", "enter"];
const _SLIDER_KEYS = ["arrowleft", "arrowright", "arrowup", "arrowdown"];

export function belongsToControl(key: string, target: EventTarget | null): boolean {
  if (!(target instanceof Element)) return false;
  if (target.closest("button, summary") !== null) return _BUTTON_KEYS.includes(key);
  return target.closest("input") !== null && _SLIDER_KEYS.includes(key);
}
