import { asset } from "@/lib/asset";

/** A drawn picture by its name, or a real photograph by its path. */
export const pic = (n: string) => asset(n.startsWith("/") ? n : `/work/art/${n}.svg`);
