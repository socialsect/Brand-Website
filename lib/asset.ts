/** Files in /public, addressed correctly when the site is served from a sub-folder (GitHub Pages). */
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
