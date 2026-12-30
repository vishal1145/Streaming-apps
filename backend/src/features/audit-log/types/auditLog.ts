export type SubjectKind = "title" | "video" | "category" | "homeRow" | "comment" | "viewer" | "admin" | "settings";

export type RecordedChange = Readonly<{
  actorId: string;
  action: string;
  subjectKind: SubjectKind;
  subjectId?: string;
  summary: string;
}>;
