import { http, HttpResponse } from "msw";
import type { BodyOf, DataOf } from "@/core/http";
import { apiUrl } from "./apiUrl";
import { server } from "./server";

type Title = DataOf<"/admin/titles">[number];
type Comment = DataOf<"/admin/comments">[number];
type Category = DataOf<"/admin/categories">[number];
type Settings = DataOf<"/admin/settings">;

const NO_CONTENT = 204;

function sendData(data: unknown) {
  return HttpResponse.json({ data });
}

function sendNothing() {
  return new HttpResponse(null, { status: NO_CONTENT });
}

function sampleTitle(name: string, status: Title["status"]): Title {
  return {
    id: name.toLowerCase().replaceAll(" ", "-"),
    name,
    status,
    kind: "FILM",
    synopsis: "",
    language: "Marathi",
    category: "Mystery",
    ageRating: "13 and over",
    releaseYear: 2026,
    themeColor: "#1f5a63",
    posterUrl: null,
    backdropUrl: null,
    videoCount: 1,
    runtimeSeconds: 5160,
    viewCount: 12,
    likeCount: 3,
    commentCount: 1,
    updatedAt: "2026-12-01T10:00:00.000Z",
  };
}

function sampleComment(id: string, reports: Comment["reports"]): Comment {
  return {
    id,
    reports,
    authorName: `Viewer ${id}`,
    body: `Comment ${id}`,
    titleId: "monsoon-express",
    titleName: "Monsoon Express",
    backdropUrl: null,
    createdAt: "2026-12-01T10:00:00.000Z",
    isHidden: false,
  };
}

export function answerWithSampleApi(): void {
  let titles = [sampleTitle("Monsoon Express", "PUBLISHED"), sampleTitle("Tea Hill", "DRAFT")];
  let comments = [sampleComment("1", ["Spam"]), sampleComment("2", ["Spoiler"]), sampleComment("3", ["Spam"])];
  let categories: Category[] = [
    { id: "mystery", name: "Mystery", titleCount: 1 },
    { id: "drama", name: "Drama", titleCount: 0 },
  ];
  let settings: Settings = {
    allowsComments: true,
    allowsLikes: true,
    offersGoogleSignIn: true,
    offersEmailSignIn: true,
    showsAnnouncement: false,
    announcement: "",
    makes480p: true,
    makes720p: true,
    makes1080p: true,
    makes4k: false,
  };

  server.use(
    http.get(apiUrl("/admin/titles"), () => sendData(titles)),
    http.patch(apiUrl("/admin/titles/:titleId"), async ({ params, request }) => {
      const { status, ...change } = (await request.json()) as BodyOf<"/admin/titles/{titleId}", "patch">;
      titles = titles.map((title) =>
        title.id === params["titleId"] ? { ...title, ...change, status: status ?? title.status } : title,
      );
      return sendNothing();
    }),
    http.get(apiUrl("/admin/titles/:titleId/videos"), () => sendData([])),
    http.get(apiUrl("/admin/comments"), () => sendData(comments)),
    http.post(apiUrl("/admin/comments/:commentId/decision"), ({ params }) => {
      comments = comments.filter((comment) => comment.id !== params["commentId"]);
      return sendNothing();
    }),
    http.get(apiUrl("/admin/categories"), () => sendData(categories)),
    http.put(apiUrl("/admin/categories"), async ({ request }) => {
      const wanted = (await request.json()) as BodyOf<"/admin/categories", "put">;
      categories = wanted.categories.map((category) => ({
        titleCount: 0,
        ...categories.find((known) => known.id === category.id),
        ...category,
      }));
      return sendNothing();
    }),
    http.get(apiUrl("/admin/settings"), () => sendData(settings)),
    http.put(apiUrl("/admin/settings"), async ({ request }) => {
      settings = (await request.json()) as Settings;
      return sendNothing();
    }),
  );
}
