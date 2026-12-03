import { SITE } from "@/lib/site";

/** Floating contact buttons. Each shows only once its detail is set in lib/site.ts. */
export default function ContactDock() {
  if (!SITE.whatsapp && !SITE.booking) return null;
  return (
    <div className="dock">
      {SITE.booking && (
        <a className="pill pill--white" href={SITE.booking} target="_blank" rel="noopener noreferrer">
          Book a call
        </a>
      )}
      {SITE.whatsapp && (
        <a
          className="pill dock__wa"
          href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(`Hi ${SITE.name}, I would like to talk about a project.`)}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          WhatsApp us
        </a>
      )}
    </div>
  );
}
