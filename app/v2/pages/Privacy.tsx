import { SITE } from "@/lib/site";
import { Legal } from "./Legal";

export default function Privacy() {
  const stats: [string, string][] = SITE.gaId
    ? [["Statistics and cookies", "We use Google Analytics to count visits and see which pages are read. It sets cookies in your browser. You can block them in your browser settings."]]
    : [];
  return (
    <Legal
      title="Privacy"
      parts={[
        ["The short version", SITE.gaId ? "We collect what you send us, and basic visit statistics. We do not sell either." : "We collect only what you send us. This website runs no analytics or advertising trackers and sets no cookies of its own."],
        ["What you send us", SITE.formEndpoint ? "The contact form sends your name, business, email address and message to us through a form service, which passes them on to our inbox." : "The contact form does not store anything. It prepares an email in your own email app, and we receive it only if you send it."],
        ["Why we use it", "To reply to you, prepare a plan and a quote, and carry out the work if you hire us. Nothing else."],
        ...stats,
        ["Who else sees it", "The services that host this website and our email handle data for us. A host records technical details such as your IP address to deliver pages and keep them safe."],
        ["How long we keep it", "As long as we need it for the conversation or the project, and longer only where the law requires."],
        ["Your choices", `You can ask for a copy of what we hold about you, or ask us to correct or delete it. Write to ${SITE.email}.`],
      ]}
    />
  );
}
