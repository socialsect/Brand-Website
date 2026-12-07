import { SITE } from "@/lib/site";
import { Legal } from "./Legal";

export default function Terms() {
  return (
    <Legal
      title="Terms"
      parts={[
        ["About this website", `This website describes the services of ${SITE.name}. Using it does not create a contract between us.`],
        ["Sample work", "Projects and screens marked as concepts or samples are illustrations. They are not client work, and the names and prices in them are made up."],
        ["Quotes and projects", "Any project is governed by its own written agreement, which sets out the scope, price, timing and who owns what."],
        ["Our content", `The design, text and code of this website belong to ${SITE.name}. Photographs are used under their own licenses. Please do not copy the site without permission.`],
        ["No guarantees", "We keep this website accurate and available as well as we reasonably can, but we cannot promise it will always be either."],
        ["Changes", "We may update these terms. The date at the top shows when we last did."],
      ]}
    />
  );
}
