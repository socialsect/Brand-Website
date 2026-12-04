import { asset } from "@/lib/asset";
import type { KINDS } from "../Studio";

/** One sample: its website in a browser and its app on a phone. */
export default function Sample({ k }: { k: (typeof KINDS)[number] }) {
  const photo = asset(`/work/${k.photo}.webp`);
  return (
    <div className="sm" data-ui role="img" aria-label={`Sample website and app for ${k.name}`} style={{ ["--tone" as string]: k.tone }}>
      <div className="sm__web">
        <div className="sm__chrome"><i /><i /><i /><span>{k.name.toLowerCase().replace(/[^a-z]/g, "")}.com</span></div>
        <div className="sm__nav"><b>{k.name}</b><span>Home</span><span>About</span><span>Contact</span></div>
        <div className="sm__hero">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={photo} alt="" />
          <strong>{k.line}</strong>
          <u>{k.action}</u>
        </div>
      </div>
      <div className="sm__phone">
        <div>
          <s />
          <b>{k.app}</b>
          {k.rows.map(([what, price]) => (
            <span key={what}>{what}<em>{price}</em></span>
          ))}
          <u>{k.action}</u>
        </div>
      </div>
    </div>
  );
}
