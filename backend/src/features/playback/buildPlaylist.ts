import type { StreamQuality, StreamSubtitle } from "./types/playback";

const _HLS_VERSION = 7;
const _BITS_PER_KILOBIT = 1000;
const _SUBTITLE_GROUP = "subtitles";

function _quoted(text: string): string {
  return `"${text.replaceAll(/["\r\n]/gu, " ")}"`;
}

function _subtitleLine({ id, language, label }: StreamSubtitle, isFirst: boolean): string {
  const address = `subtitles/${id}.m3u8`;
  const details = [
    "TYPE=SUBTITLES",
    `GROUP-ID=${_quoted(_SUBTITLE_GROUP)}`,
    `NAME=${_quoted(label)}`,
    `LANGUAGE=${_quoted(language)}`,
    `DEFAULT=${isFirst ? "YES" : "NO"}`,
    "AUTOSELECT=YES",
    `URI=${_quoted(address)}`,
  ];
  return `#EXT-X-MEDIA:${details.join(",")}`;
}

function _qualityLines(quality: StreamQuality, hasSubtitles: boolean): string[] {
  const details = [
    `BANDWIDTH=${quality.bitrateKbps * _BITS_PER_KILOBIT}`,
    `AVERAGE-BANDWIDTH=${quality.averageKbps * _BITS_PER_KILOBIT}`,
    `RESOLUTION=${quality.widthPixels}x${quality.heightPixels}`,
    `FRAME-RATE=${quality.framesPerSecond.toFixed(3)}`,
    `CODECS=${_quoted(quality.codecs)}`,
    ...(hasSubtitles ? [`SUBTITLES=${_quoted(_SUBTITLE_GROUP)}`] : []),
  ];
  return [`#EXT-X-STREAM-INF:${details.join(",")}`, `files/${quality.playlistPath}`];
}

export function buildMainPlaylist(qualities: readonly StreamQuality[], subtitles: readonly StreamSubtitle[]): string {
  return [
    "#EXTM3U",
    `#EXT-X-VERSION:${_HLS_VERSION}`,
    "#EXT-X-INDEPENDENT-SEGMENTS",
    ...subtitles.map((subtitle, position) => _subtitleLine(subtitle, position === 0)),
    ...qualities.flatMap((quality) => _qualityLines(quality, subtitles.length > 0)),
    "",
  ].join("\n");
}

export function buildSubtitlePlaylist(fileName: string, durationSeconds: number): string {
  return [
    "#EXTM3U",
    `#EXT-X-VERSION:${_HLS_VERSION}`,
    `#EXT-X-TARGETDURATION:${durationSeconds}`,
    "#EXT-X-PLAYLIST-TYPE:VOD",
    `#EXTINF:${durationSeconds},`,
    `../files/subtitles/${fileName}`,
    "#EXT-X-ENDLIST",
    "",
  ].join("\n");
}
