import type { Metadata } from "next";
import { SITE } from "@/lib/site";
import Contact from "../../v2/pages/Contact";

export const metadata: Metadata = { title: "Contact", description: "Tell us about your business in one short paragraph. We reply with a plan and a quote.", alternates: { canonical: `${SITE.url}/contact` } };

export default function Page() {
  return <Contact />;
}
