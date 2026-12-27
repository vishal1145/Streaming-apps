const _BYTE_UNITS = ["B", "KB", "MB", "GB", "TB"] as const;
const _BYTES_PER_STEP = 1024;
const _SECONDS_PER_MINUTE = 60;
const _SECONDS_PER_HOUR = 3600;
const _WHOLE_NUMBER_FLOOR = 100;

const _COMPACT_NUMBER = new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 });
const _DATE_AND_TIME = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeStyle: "short" });

function _twoDigits(amount: number): string {
  return String(amount).padStart(2, "0");
}

export function formatBytes(bytes: number): string {
  if (bytes <= 0) return "0 B";
  const largestUnit = _BYTE_UNITS.length - 1;
  const unitIndex = Math.min(Math.floor(Math.log(bytes) / Math.log(_BYTES_PER_STEP)), largestUnit);
  const amount = bytes / _BYTES_PER_STEP ** unitIndex;
  const isWhole = unitIndex === 0 || amount >= _WHOLE_NUMBER_FLOOR;
  return `${isWhole ? Math.round(amount) : amount.toFixed(1)} ${_BYTE_UNITS[unitIndex]}`;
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

export function formatCount(count: number): string {
  return _COMPACT_NUMBER.format(count);
}

export function formatDateTime(isoDate: string): string {
  const date = new Date(isoDate);
  return Number.isNaN(date.getTime()) ? "" : _DATE_AND_TIME.format(date);
}
