import type { Metadata } from "next";
import { SITE } from "@/lib/site";
import Privacy from "../../v2/pages/Privacy";

export const metadata: Metadata = { title: "Privacy", description: "What this website collects, and what it does not.", alternates: { canonical: `${SITE.url}/privacy` } };

export default function Page() {
  return <Privacy />;
}
