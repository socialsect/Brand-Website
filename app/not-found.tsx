import type { Metadata } from "next";
import { Menu, sans } from "./v2/ui";
import { to } from "./v2/to";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className={`v2 pg ${sans.variable}`}>
      <Menu />
      <main className="nf">
        <h1 aria-label="404, page not found">4<i aria-hidden="true" />4</h1>
        <p>This page bounced off somewhere. The rest of the site is still here.</p>
        <a className="pg-btn" href={to("/")}>Back to the homepage</a>
      </main>
    </div>
  );
}
