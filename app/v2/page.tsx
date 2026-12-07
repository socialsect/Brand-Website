import type { Metadata } from "next";
import { SITE } from "@/lib/site";
import Home from "./Home";

/** The review link that was shared before the design became the homepage. */
export const metadata: Metadata = { alternates: { canonical: SITE.url }, robots: { index: false, follow: true } };

export default function Page() {
  return <Home />;
}
