const _SECONDS_PER_MINUTE = 60;
const _SECONDS_PER_HOUR = 3600;

function _twoDigits(amount: number): string {
  return String(amount).padStart(2, "0");
}

export function formatDuration(totalSeconds: number): string {
  const hours = Math.floor(totalSeconds / _SECONDS_PER_HOUR);
  const minutes = Math.floor((totalSeconds % _SECONDS_PER_HOUR) / _SECONDS_PER_MINUTE);
  if (hours > 0) return `${hours} h ${_twoDigits(minutes)} min`;
  if (minutes > 0) return `${minutes} min`;
  return `${Math.round(totalSeconds)} s`;
}

export function formatClock(totalSeconds: number): string {
  const wholeSeconds = Math.max(0, Math.floor(totalSeconds));
  const hours = Math.floor(wholeSeconds / _SECONDS_PER_HOUR);
  const minutes = Math.floor((wholeSeconds % _SECONDS_PER_HOUR) / _SECONDS_PER_MINUTE);
  const seconds = _twoDigits(wholeSeconds % _SECONDS_PER_MINUTE);
  return hours > 0 ? `${hours}:${_twoDigits(minutes)}:${seconds}` : `${minutes}:${seconds}`;
}
