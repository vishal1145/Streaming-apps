const _JPG_START = "ffd8ff";
const _PNG_START = "89504e470d0a1a0a";
const _WEBP_CONTAINER = "RIFF";
const _WEBP_MARK = "WEBP";
const _WEBP_MARK_START = 8;
const _WEBP_MARK_END = 12;
const _LONGEST_START = 8;

export function readImageType(image: Buffer): "jpg" | "png" | "webp" | null {
  const start = image.subarray(0, _LONGEST_START).toString("hex");
  if (start.startsWith(_JPG_START)) return "jpg";
  if (start === _PNG_START) return "png";
  const isWebp =
    image.subarray(0, _WEBP_CONTAINER.length).toString("latin1") === _WEBP_CONTAINER &&
    image.subarray(_WEBP_MARK_START, _WEBP_MARK_END).toString("latin1") === _WEBP_MARK;
  return isWebp ? "webp" : null;
}
