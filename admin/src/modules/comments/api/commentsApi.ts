import { minutesAgo, sampleReply } from "@/shared/lib/sampleReply";
import type { CommentDecision, DecisionOnComment, ViewerComment } from "../types/comment";

const _HOUR = 60;

let _comments: ViewerComment[] = [
  {
    id: "1",
    authorName: "Rhea M.",
    text: "Whoever wrote the ending owes me three hours of sleep. Count them again!",
    titleId: "monsoon-express",
    titleName: "Monsoon Express",
    artworkUrl: "/sample-art/train.svg",
    writtenAt: minutesAgo(8),
    isHidden: false,
    reports: [],
  },
  {
    id: "2",
    authorName: "user_48213",
    text: "FREE movies at my site, link in profile >>> watch-hd-now",
    titleId: "the-last-lighthouse",
    titleName: "The Last Lighthouse",
    artworkUrl: "/sample-art/lighthouse.svg",
    writtenAt: minutesAgo(21),
    isHidden: false,
    reports: ["Spam", "Spam", "Spam", "Scam or fraud"],
  },
  {
    id: "3",
    authorName: "Dev K.",
    text: "Episode 3 spoiler: the guide is the stranger from episode 1. Called it.",
    titleId: "salt-road",
    titleName: "Salt Road",
    artworkUrl: "/sample-art/desert.svg",
    writtenAt: minutesAgo(_HOUR),
    isHidden: false,
    reports: ["Spoiler"],
  },
  {
    id: "4",
    authorName: "anon_774",
    text: "People from that town are all idiots, honestly.",
    titleId: "paper-kites",
    titleName: "Paper Kites",
    artworkUrl: "/sample-art/kites.svg",
    writtenAt: minutesAgo(2 * _HOUR),
    isHidden: false,
    reports: ["Hate or harassment", "Hate or harassment"],
  },
  {
    id: "5",
    authorName: "Meera S.",
    text: "My grandmother worked on an estate like this. Watched it with her twice.",
    titleId: "tea-hill",
    titleName: "Tea Hill",
    artworkUrl: "/sample-art/tea.svg",
    writtenAt: minutesAgo(3 * _HOUR),
    isHidden: false,
    reports: [],
  },
  {
    id: "6",
    authorName: "Arjun P.",
    text: "This short is my entire office in 58 seconds.",
    titleId: "chai-break",
    titleName: "Chai Break",
    artworkUrl: "/sample-art/tea.svg",
    writtenAt: minutesAgo(5 * _HOUR),
    isHidden: false,
    reports: [],
  },
  {
    id: "7",
    authorName: "user_9912",
    text: "first",
    titleId: "deep-blue-school",
    titleName: "Deep Blue School",
    artworkUrl: "/sample-art/whale.svg",
    writtenAt: minutesAgo(26 * _HOUR),
    isHidden: true,
    reports: ["Spam"],
  },
];

const _CHANGE_BY_DECISION: Record<Exclude<CommentDecision, "remove">, Partial<ViewerComment>> = {
  keep: { reports: [] },
  hide: { isHidden: true },
  restore: { isHidden: false, reports: [] },
};

export function fetchComments(): Promise<ViewerComment[]> {
  return sampleReply(_comments);
}

export function decideOnComment({ commentId, decision }: DecisionOnComment): Promise<void> {
  if (decision === "remove") {
    _comments = _comments.filter((comment) => comment.id !== commentId);
  } else {
    const change = _CHANGE_BY_DECISION[decision];
    _comments = _comments.map((comment) => (comment.id === commentId ? { ...comment, ...change } : comment));
  }
  return sampleReply(undefined);
}
