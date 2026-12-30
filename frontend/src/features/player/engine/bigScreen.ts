import { usePlayer } from "../store/usePlayer";

const _WITHOUT_BROWSER_BARS = { navigationUI: "hide" } as const;

function _canFillTheDisplay(): boolean {
  return typeof document.documentElement.requestFullscreen === "function";
}

function _returnToTheWindow(): void {
  if (document.fullscreenElement) document.exitFullscreen().catch(() => undefined);
}

async function _fillTheDisplay(): Promise<void> {
  try {
    await document.documentElement.requestFullscreen(_WITHOUT_BROWSER_BARS);
  } catch {
    return;
  }
  if (!usePlayer.getState().isBigScreen) _returnToTheWindow();
}

export function openBigScreen(): void {
  usePlayer.setState({ isBigScreen: true });
  if (_canFillTheDisplay()) void _fillTheDisplay();
}

export function leaveBigScreen(): void {
  usePlayer.setState({ isBigScreen: false });
  _returnToTheWindow();
}

export function toggleBigScreen(): void {
  if (usePlayer.getState().isBigScreen) leaveBigScreen();
  else openBigScreen();
}
