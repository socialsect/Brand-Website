import { asset } from "@/lib/asset";

/** A poster between the chapters: who we build for, beside a real consultation. */
export default function Marquee() {
  return (
    <section className="poster" aria-label="Who we build for">
      <div className="poster__words">
        <p className="poster__title">
          Hospitals. Clinics. <em>Labs. Pharmacies.</em>
        </p>
        <p>Appointments, reports, billing and reminders.</p>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={asset("/work/care/consult.webp")} alt="A doctor talking with a patient across a desk" width={960} height={720} loading="lazy" decoding="async" />
    </section>
  );
}
