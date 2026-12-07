import { SITE } from "@/lib/site";
import { Shell, Title } from "../ui";

/** Plain-language legal pages. */
export function Legal({ title, parts }: { title: string; parts: [string, string][] }) {
  return (
    <Shell>
      <section className="pg-hero lg-top" aria-label={title}>
        <Title lines={[title]} />
        <div className="pg-sub">
          <p>Last updated December 2026. Questions: <a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
        </div>
      </section>
      <section className="lg-body" aria-label={`${title} details`}>
        {parts.map(([h, body]) => (
          <div key={h}>
            <h2>{h}</h2>
            <p>{body}</p>
          </div>
        ))}
      </section>
    </Shell>
  );
}
