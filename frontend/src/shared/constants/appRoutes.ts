export const APP_ROUTES = {
  home: "/",
  search: "/search",
  myList: "/my-list",
  signIn: "/sign-in",
  searchFor(searchText: string) {
    return `/search?q=${encodeURIComponent(searchText)}`;
  },
  watch(filmSlug: string) {
    return `/watch/${encodeURIComponent(filmSlug)}`;
  },
};
