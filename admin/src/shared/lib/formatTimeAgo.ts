const _MS_PER_MINUTE = 60_000;
const _MINUTES_PER_HOUR = 60;
const _MINUTES_PER_DAY = 1440;
const _DAYS_SHOWN_AS_AGO = 14;
const _DATE = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" });

function _plural(amount: number, unit: string): string {
  return `${amount} ${unit}${amount === 1 ? "" : "s"} ago`;
}

export function formatDate(isoDate: string): string {
  return _DATE.format(new Date(isoDate));
}

export function formatTimeAgo(isoDate: string, now: number = Date.now()): string {
  const minutes = Math.floor((now - new Date(isoDate).getTime()) / _MS_PER_MINUTE);
  if (minutes < 1) return "Just now";
  if (minutes < _MINUTES_PER_HOUR) return `${minutes} min ago`;
  if (minutes < _MINUTES_PER_DAY) return _plural(Math.floor(minutes / _MINUTES_PER_HOUR), "hour");
  const days = Math.floor(minutes / _MINUTES_PER_DAY);
  if (days === 1) return "Yesterday";
  return days <= _DAYS_SHOWN_AS_AGO ? _plural(days, "day") : formatDate(isoDate);
}
