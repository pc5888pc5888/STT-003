import { WORKS } from "./contentRegistry";

export const PUBLICATION_PAGE_SIZE = 12;
export const PUBLICATION_ROUTES: Record<string, string | undefined> = {
  "/columns": undefined,
  "/columns/legal": "legal",
  "/columns/humanistic": "humanistic",
  "/columns/news": "news",
};

export function publicationPageCount(pathname: string) {
  const series = PUBLICATION_ROUTES[pathname];
  const count = WORKS.filter(work => !series || work.series === series).length;
  return Math.max(1, Math.ceil(count / PUBLICATION_PAGE_SIZE));
}

export function publicationCanonicalPath(pathname: string, search = "") {
  if (!Object.prototype.hasOwnProperty.call(PUBLICATION_ROUTES, pathname)) return pathname;
  const params = new URLSearchParams(search);
  // Filtered views keep their existing canonical. Only the default archive
  // sequence has matching, independently readable static pages.
  if (["q", "theme", "source", "year", "series", "order"].some(key => params.has(key))) return pathname;
  const requested = Number(params.get("page") || 1);
  const page = Math.min(publicationPageCount(pathname), Math.max(1, Number.isFinite(requested) ? Math.floor(requested) : 1));
  return page > 1 ? `${pathname}?page=${page}` : pathname;
}
