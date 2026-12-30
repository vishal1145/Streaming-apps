const _HOME_PATH = "/";
const _OWN_SITE_PATH = /^\/(?![/\\])[^\t\n\r]*$/u;

export function readSafeNextPath(nextPath: string | undefined): string {
  if (nextPath === undefined || !_OWN_SITE_PATH.test(nextPath)) return _HOME_PATH;
  return nextPath;
}
