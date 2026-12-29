const _REPLY_AFTER_MS = 150;
const _MS_PER_MINUTE = 60_000;

export function sampleReply<Data>(data: Data): Promise<Data> {
  return new Promise((resolve) => {
    window.setTimeout(() => resolve(structuredClone(data)), _REPLY_AFTER_MS);
  });
}

export function minutesAgo(minutes: number): string {
  return new Date(Date.now() - minutes * _MS_PER_MINUTE).toISOString();
}
