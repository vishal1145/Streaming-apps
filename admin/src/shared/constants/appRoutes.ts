export const APP_ROUTES = {
  dashboard: "/",
  signIn: "/sign-in",
  titles: "/titles",
  title: "/titles/:titleId",
  uploads: "/uploads",
  categories: "/categories",
  homeRows: "/home-rows",
  comments: "/comments",
  viewers: "/viewers",
  admins: "/admins",
  reports: "/reports",
  jobs: "/jobs",
  auditLog: "/audit-log",
  settings: "/settings",
};

export const TITLE_PARAMETER = "title";

export function uploadPathFor(titleId: string): string {
  return `${APP_ROUTES.uploads}?${TITLE_PARAMETER}=${titleId}`;
}

export function titlePath(titleId: string): string {
  return APP_ROUTES.title.replace(":titleId", encodeURIComponent(titleId));
}
