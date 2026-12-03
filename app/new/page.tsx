import type { Metadata } from "next";
import BuildLive from "./BuildLive";
import "./new.css";

export const metadata: Metadata = {
  title: "Watch your app and website being built",
  description: "Type your business name and see Nexora put together a website and a mobile app for it, live.",
};

export default function Page() {
  return <BuildLive />;
}
