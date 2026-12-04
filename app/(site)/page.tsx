import type { Metadata } from "next";
import Draft from "@/components/draft/Draft";

export const metadata: Metadata = { description: "We build websites and apps for your business." };

export default function Page() {
  return <Draft page="home" />;
}
