import { asset } from "@/lib/asset";

/** A plain link to a page: every page is its own document, not a view swapped in by script. */
export const to = (path: string) => {
  const [page, hash] = path.split("#");
  const [route, query] = page.split("?");
  const folder = process.env.NEXT_PUBLIC_BASE_PATH && route !== "/" ? `${route}/` : route;
  return asset(`${folder}${query ? `?${query}` : ""}${hash ? `#${hash}` : ""}`);
};
