import { subtitleNotAccepted } from "./titleErrors";

const _VTT_START = "WEBVTT";
const _SRT_TIME = /(\d{2}:\d{2}:\d{2}),(\d{3})/gu;
const _ANY_CUE = /\d{2}:\d{2}[:.]\d{2,3}.*-->/u;
const _BYTE_ORDER_MARK = /^\uFEFF/u;

export function toWebVtt(text: string): string {
  const subtitles = text.replace(_BYTE_ORDER_MARK, "").replaceAll("\r\n", "\n").trim();
  if (!_ANY_CUE.test(subtitles)) throw subtitleNotAccepted();
  if (subtitles.startsWith(_VTT_START)) return `${subtitles}\n`;
  return `${_VTT_START}\n\n${subtitles.replaceAll(_SRT_TIME, "$1.$2")}\n`;
}
