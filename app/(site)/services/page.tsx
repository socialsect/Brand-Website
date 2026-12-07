import type { Metadata } from "next";
import { SITE } from "@/lib/site";
import Services from "../../v2/pages/Services";

export const metadata: Metadata = { title: "Services", description: "Websites, online stores, mobile apps and dashboards, designed and built by one team. Try each one on this page.", alternates: { canonical: `${SITE.url}/services` } };

export default function Page() {
  return <Services />;
}
