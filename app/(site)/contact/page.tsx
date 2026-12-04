import type { Metadata } from "next";
import Draft from "@/components/draft/Draft";

export const metadata: Metadata = { title: "Contact", description: "Tell us about your business." };

export default function Page() {
  return <Draft page="contact" />;
}
