import type { Metadata } from "next";
import { SITE } from "@/lib/site";
import Terms from "../../v2/pages/Terms";

export const metadata: Metadata = { title: "Terms", description: "The terms for using this website.", alternates: { canonical: `${SITE.url}/terms` } };

export default function Page() {
  return <Terms />;
}
