const _THUMB_PX = 16;

export function shareAt(pointerX: number, left: number, width: number): number {
  const share = (pointerX - left - _THUMB_PX / 2) / Math.max(1, width - _THUMB_PX);
  return Math.min(1, Math.max(0, share));
}

export function peekLeft(share: number, peekWidth: number): string {
  const thumbCentre = `${_THUMB_PX / 2}px + ${share} * (100% - ${_THUMB_PX}px)`;
  return `clamp(${peekWidth / 2}px, ${thumbCentre}, 100% - ${peekWidth / 2}px)`;
}
