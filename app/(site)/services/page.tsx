import type { Metadata } from "next";
import Draft from "@/components/draft/Draft";

export const metadata: Metadata = { title: "Services", description: "Websites, mobile apps and staff dashboards." };

export default function Page() {
  return <Draft page="services" />;
}
