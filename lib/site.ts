// Single source of truth for brand + copy. Change the name/email here and the whole site follows.

export const SITE = {
  // Fill these two in and the WhatsApp and "Book a call" buttons appear by themselves.
  /** WhatsApp number with country code, digits only, e.g. 9198XXXXXXXX */
  whatsapp: "" as string,
  /** Cal.com / Calendly link */
  booking: "" as string,
  /** A form service address (Formspree, Basin and the like). Empty: the contact form opens the visitor's email app. */
  formEndpoint: "" as string,
  /** Google Analytics 4 measurement ID, e.g. G-XXXXXXXXXX. Empty: nothing is tracked. */
  gaId: process.env.NEXT_PUBLIC_GA_ID || "",
  name: "Nexora",
  tagline: "We build websites and apps.",
  // Placeholder until the client confirms the real domain + mailbox.
  email: "hello@nexora.studio",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://nexora.studio",
  description:
    "Nexora designs and builds websites and mobile apps for businesses: online shops, bookings, payments and more.",
} as const;

export const RAIL = [
  { label: "How we work", href: "#process", ground: "white" },
  { label: "Websites", href: "#websites", ground: "red" },
  { label: "Apps", href: "#apps", ground: "black" },
  { label: "Concepts", href: "#concepts", ground: "paper" },
  { label: "Start a project", href: "#brief", ground: "navy" },
] as const;

export const ACTS = [
  {
    id: "sketch",
    ink: "dark",
    title: "We start on paper.",
    body: "Every project begins with a conversation and a pencil. We map how patients find you, book and wait, and the screens that matter, then agree what we will build and what we will leave out.",
  },
  {
    id: "design",
    ink: "dark",
    title: "Then we design it.",
    body: "Layout, type, colour and motion are drawn for your hospital, not pulled from a template. You see every screen, layer by layer, before a line of code is written.",
  },
  {
    id: "build",
    ink: "light",
    title: "Then we build it to last.",
    body: "Clean, tested code on a stack chosen for your product. We set a performance budget on day one, so a patient on an older phone can still book quickly.",
  },
  {
    id: "launch",
    ink: "light",
    title: "Then the lights come up.",
    body: "We deploy, monitor and hand over everything you need to run it: the code, the accounts and a walkthrough. After that we stay close for whatever comes next.",
  },
] as const;

export const SERVICES = {
  websites: {
    title: "Hospital websites patients can use",
    body: "Websites for hospitals, clinics, labs and pharmacies. Patients find the right doctor and book without calling.",
    list: [
      "Doctor and department pages",
      "Online appointment booking",
      "Location, timings and emergency contact",
      "Pages your staff can edit",
      "Readable, accessible and fast on phones",
      "Hosting, launch and handover",
    ],
  },
  apps: {
    title: "Patient apps and staff dashboards",
    body: "Apps for iPhone and Android for patients, and the web dashboard your front desk and doctors work in.",
    list: [
      "Book, change and cancel visits",
      "Lab reports and prescriptions",
      "Reminders and notifications",
      "Online payments and bills",
      "Front desk and doctor dashboards",
      "Updates and ongoing support",
    ],
  },
} as const;

// Illustrative studio concepts, NOT client work. Labelled as such on the page.
export const CONCEPTS = [
  { name: "Larder", kind: "app", note: "Pantry and recipe app", poster: "/work/larder.png" },
  { name: "Tidewatch", kind: "website", note: "Surf forecast site", poster: "/work/tidewatch.png" },
  { name: "Ledgerly", kind: "app", note: "Invoicing for freelancers", poster: "/work/ledgerly.png" },
  { name: "Orchard & Row", kind: "website", note: "Plant shop", poster: "/work/orchard.png" },
  { name: "Fieldnotes", kind: "app", note: "Field-service checklists", poster: "/work/fieldnotes.png" },
  { name: "Moorings", kind: "website", note: "Harbour hotel booking", poster: "/work/moorings.png" },
] as const;

export const FAQ = [
  {
    q: "What do you build?",
    a: "Websites, online shops, mobile apps and the dashboards your team uses to run them.",
  },
  {
    q: "How long does a project take?",
    a: "A focused website usually takes four to eight weeks. An app takes longer, depending on what it needs to do. You get a dated plan after our first conversation.",
  },
  {
    q: "How much does it cost?",
    a: "Every project is quoted from its scope. Fill in the brief and we reply with a quote and a timeline.",
  },
  {
    q: "How is customer data handled?",
    a: "Privacy rules differ by country, so we agree which ones apply to you before we design anything, and plan sign-in and staff access around them.",
  },
  {
    q: "Who owns the code?",
    a: "You do. At handover you get the repository, the accounts and a walkthrough.",
  },
  {
    q: "Do you keep working after launch?",
    a: "If you want us to. We can stay on for updates and new features, or hand everything to your team with clear notes.",
  },
] as const;

export const BRIEF = {
  kinds: [
    { id: "website", label: "A website" },
    { id: "app", label: "A mobile app" },
    { id: "both", label: "Both" },
  ],
  sizes: [
    { id: "small", label: "A single page" },
    { id: "medium", label: "Five to ten screens" },
    { id: "large", label: "A full product" },
  ],
  extras: [
    { id: "3d", label: "Online appointments" },
    { id: "shop", label: "Reports and prescriptions" },
    { id: "cms", label: "Doctor and department pages" },
    { id: "auth", label: "Billing and payments" },
  ],
  timing: [
    { id: "month", label: "Within a month" },
    { id: "quarter", label: "One to three months" },
    { id: "flex", label: "I am flexible" },
  ],
} as const;

export const NAV = [
  { label: "Services", href: "#services" },
  { label: "Demo", href: "#work" },
  { label: "How we work", href: "#process" },
  { label: "Questions", href: "#questions" },
  { label: "Contact", href: "#contact" },
] as const;
