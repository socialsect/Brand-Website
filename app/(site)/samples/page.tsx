import type { Metadata } from "next";
import Draft from "@/components/draft/Draft";

export const metadata: Metadata = { title: "Samples", description: "Sample websites and apps for health businesses." };

export default function Page() {
  return <Draft page="samples" />;
}
