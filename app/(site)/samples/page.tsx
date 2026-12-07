import type { Metadata } from "next";
import { SITE } from "@/lib/site";
import Work from "../../v2/pages/Work";

export const metadata: Metadata = { title: "Work", description: "Studio concepts for a hotel, a fitness app, a store, real estate, a restaurant and a tour company.", alternates: { canonical: `${SITE.url}/samples` } };

export default function Page() {
  return <Work />;
}
