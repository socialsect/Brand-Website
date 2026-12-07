import type { Metadata } from "next";
import { SITE } from "@/lib/site";
import Process from "../../v2/pages/Process";

export const metadata: Metadata = { title: "How we work", description: "From the first conversation to launch day: what we do, what you do and what you get.", alternates: { canonical: `${SITE.url}/process` } };

export default function Page() {
  return <Process />;
}
