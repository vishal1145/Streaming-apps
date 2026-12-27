export const APP_ROUTES = {
  home: "/",
  browse: "/browse",
  search: "/search",
  myList: "/my-list",
  signIn: "/sign-in",
  title(titleId: string) {
    return `/title/${encodeURIComponent(titleId)}`;
  },
  watch(videoId: string) {
    return `/watch/${encodeURIComponent(videoId)}`;
  },
};
