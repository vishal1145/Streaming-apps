import { minutesAgo } from "@/shared/lib/sampleReply";
import type { Upload } from "../types/upload";

const _GIGABYTE = 1024 ** 3;
const _MEGABYTE = 1024 ** 2;
const _UNTOUCHED = { isPaused: false, problem: null, finishedAt: null };

export const SAMPLE_UPLOADS: Upload[] = [
  {
    ..._UNTOUCHED,
    id: "upload-1",
    fileName: "night-market-master.mov",
    sizeBytes: 31.4 * _GIGABYTE,
    titleName: "Night Market",
    artworkUrl: "/sample-art/market.svg",
    step: 0,
    stepPercent: 64,
  },
  {
    ..._UNTOUCHED,
    id: "upload-2",
    fileName: "salt-road-s01e06.mp4",
    sizeBytes: 6.2 * _GIGABYTE,
    titleName: "Salt Road · Episode 6",
    artworkUrl: "/sample-art/desert.svg",
    step: 3,
    stepPercent: 38,
  },
  {
    ..._UNTOUCHED,
    id: "upload-3",
    fileName: "night-bus-final.mp4",
    sizeBytes: 412 * _MEGABYTE,
    titleName: "Night Bus",
    artworkUrl: "/sample-art/market.svg",
    step: 1,
    stepPercent: 100,
    problem: "The audio track could not be read.",
  },
  {
    ..._UNTOUCHED,
    id: "upload-4",
    fileName: "chai-break-vertical.mp4",
    sizeBytes: 96 * _MEGABYTE,
    titleName: "Chai Break",
    artworkUrl: "/sample-art/tea.svg",
    step: 5,
    stepPercent: 100,
    finishedAt: minutesAgo(95),
  },
  {
    ..._UNTOUCHED,
    id: "upload-5",
    fileName: "monsoon-express-trailer.mp4",
    sizeBytes: 1.1 * _GIGABYTE,
    titleName: "Monsoon Express · Trailer",
    artworkUrl: "/sample-art/train.svg",
    step: 5,
    stepPercent: 100,
    finishedAt: minutesAgo(1600),
  },
];

export const SAMPLE_NEW_UPLOAD: Omit<Upload, "id" | "fileName" | "sizeBytes"> = {
  ..._UNTOUCHED,
  titleName: "Not linked to a title yet",
  artworkUrl: "/sample-art/desert.svg",
  step: 0,
  stepPercent: 0,
};
