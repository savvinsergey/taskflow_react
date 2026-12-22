const DEFAULT_ROUTE = '/analytics';
const ALLOWED_PATH = /^\/(?:analytics|projects(?:\/[a-zA-Z0-9_-]+)?)\/?$/;

export function getSafeReturnUrl(returnTo: string | null): string {
  if (!returnTo || /[\r\n\t]/.test(returnTo)) return DEFAULT_ROUTE;

  const [path] = returnTo.split(/[?#]/, 1);
  return ALLOWED_PATH.test(path) ? returnTo : DEFAULT_ROUTE;
}
