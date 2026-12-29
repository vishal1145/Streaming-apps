import { sampleReply } from "@/shared/lib/sampleReply";
import type { HomeRow } from "../types/homeRow";

const _VISIBLE = { isVisible: true, isFeatured: false };

let _homeRows: HomeRow[] = [
  { id: "featured", name: "Featured", isVisible: true, isFeatured: true, titleIds: ["monsoon-express"] },
  {
    ..._VISIBLE,
    id: "new",
    name: "New this week",
    titleIds: ["salt-road", "monsoon-express", "chai-break", "the-last-lighthouse"],
  },
  {
    ..._VISIBLE,
    id: "mystery",
    name: "Keep the lights on",
    titleIds: ["monsoon-express", "the-last-lighthouse", "tea-hill"],
  },
  { ..._VISIBLE, id: "shorts", name: "Shorts", titleIds: ["chai-break", "paper-boat"] },
  {
    id: "family",
    name: "Family night",
    isVisible: false,
    isFeatured: false,
    titleIds: ["paper-kites", "deep-blue-school", "paper-boat"],
  },
];

export function fetchHomeRows(): Promise<HomeRow[]> {
  return sampleReply(_homeRows);
}

export function saveHomeRows(homeRows: HomeRow[]): Promise<void> {
  _homeRows = homeRows;
  return sampleReply(undefined);
}
