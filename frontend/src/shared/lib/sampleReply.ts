const _REPLY_AFTER_MS = 120;

export function sampleReply<Data>(data: Data): Promise<Data> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(data), _REPLY_AFTER_MS);
  });
}
