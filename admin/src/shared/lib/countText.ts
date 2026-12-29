const _WHOLE_NUMBER = new Intl.NumberFormat("en-US");

export function formatWhole(amount: number): string {
  return _WHOLE_NUMBER.format(amount);
}

export function countText(amount: number, singular: string, plural = `${singular}s`): string {
  return `${formatWhole(amount)} ${amount === 1 ? singular : plural}`;
}
