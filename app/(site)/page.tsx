import type { Metadata } from "next";
import { SITE } from "@/lib/site";
import Home from "../v2/Home";

export const metadata: Metadata = { alternates: { canonical: SITE.url } };

export default function Page() {
  return <Home />;
}
