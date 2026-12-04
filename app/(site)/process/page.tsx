import type { Metadata } from "next";
import Draft from "@/components/draft/Draft";

export const metadata: Metadata = { title: "Process", description: "How a project runs and what you receive." };

export default function Page() {
  return <Draft page="process" />;
}
