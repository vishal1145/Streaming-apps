const _MS_PER_SECOND = 1000;
const _SECONDS_PER_DAY = 86_400;

export function secondsFromNow(seconds: number, now: Date = new Date()): Date {
  return new Date(now.getTime() + seconds * _MS_PER_SECOND);
}

export function daysInSeconds(days: number): number {
  return days * _SECONDS_PER_DAY;
}

export function hasExpired(expiresAt: Date, now: Date = new Date()): boolean {
  return expiresAt.getTime() <= now.getTime();
}
