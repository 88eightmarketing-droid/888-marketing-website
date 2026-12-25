/**
 * The software 888 has built and can show in public.
 *
 * Rules for this file:
 * - Only what works today. "Soon" does not go on the page.
 * - No client numbers, no client screens, no sign-in addresses. The pictures on
 *   the pages are drawn in code with made-up data and labelled as examples.
 * - Say who owns it.
 * - FamilySignal: never call it secure or audited; it never replaces 911.
 * - Projects that are private, unannounced or waiting on someone else's yes are
 *   not named here, not even in a comment. software.test.ts guards the wording.
 * - This repository may be read by anyone: no private name belongs in any file.
 */
export type MockId = "kitchen" | "jobs" | "family" | "studio";

export interface SoftwareSystem {
  slug: string;
  name: string;
  field: string;
  seoTitle: string;
  /** One line a stranger understands. */
  line: string;
  title: [string, string];
  summary: string;
  status: string;
  owner: string;
  usedBy: string;
  mock: MockId;
  flowTitle: string;
  flow: { title: string; body: string }[];
  features: { title: string; body: string }[];
  safeguards: string[];
  limits?: string;
  link?: { label: string; href: string };
  ask: string;
  need: string;
}

export const software: readonly SoftwareSystem[] = [
  {
    slug: "angeles-os",
    name: "Angeles OS",
    field: "Restaurants",
    seoTitle: "Angeles OS, restaurant software",
    line: "Takes the order, tells the kitchen, and keeps every store on the same page.",
    title: ["One system,", "from order to counter."],
    summary: "Angeles OS connects a restaurant’s website to its kitchen, its counter and its office. An order comes in once and everyone who needs it sees it.",
    status: "In use",
    owner: "Angeles OS is proprietary to 888 Marketing, and offered to restaurants as a service.",
    usedBy: "Carnitas El Rincón, a restaurant group with many locations.",
    mock: "kitchen",
    flowTitle: "One order, start to finish",
    flow: [
      { title: "A guest orders", body: "On the website or at the counter, from the menu for that store." },
      { title: "The kitchen sees it", body: "It lands on the store’s screen with the pickup time and every note." },
      { title: "The store accepts", body: "If a catering tray waits too long for an answer, the system calls the store." },
      { title: "The office knows", body: "Managers see each location in one place, without phoning around." },
    ],
    features: [
      { title: "Online ordering", body: "Your own ordering page, by location, on your own site." },
      { title: "Catering trays", body: "Requests go to the right store, which accepts or declines each one." },
      { title: "Kitchen screen", body: "New, cooking and ready, in large type that reads across a kitchen." },
      { title: "Counter orders", body: "Staff take walk-in orders on a tablet." },
      { title: "Stock", body: "Count what came in and what went out, by store." },
      { title: "Command center", body: "The office view of stores, devices and open requests." },
    ],
    safeguards: [
      "Counter orders keep working when the Wi-Fi drops, and send when it returns.",
      "Pressing twice does not create two orders.",
      "Each person sees only what their role needs.",
      "The office is told when a store’s device goes quiet.",
    ],
    ask: "Talk about your restaurant",
    need: "Business software / automation",
  },
  {
    slug: "delfina-os",
    name: "DelfinaOS",
    field: "Property services",
    seoTitle: "DelfinaOS, property services software",
    line: "Runs a property job from the first request to the paid invoice.",
    title: ["Every job,", "from request to paid."],
    summary: "DelfinaOS is the operating system for a property-services company. Requests, quotes, crews, showings and invoices live in one place, and the client can follow along.",
    status: "In use",
    owner: "Built by 888 for Delfina Property Solutions, a company with the same owner.",
    usedBy: "Delfina Property Solutions, in the San Francisco Bay Area.",
    mock: "jobs",
    flowTitle: "One job, start to finish",
    flow: [
      { title: "A client asks", body: "Online, any time of day, with the address and what they need." },
      { title: "They approve the quote", body: "The quote opens from a link. They read it, sign it and pay." },
      { title: "The crew does the work", body: "Work orders show who is going, where and when." },
      { title: "The client gets proof", body: "The report and the invoice sit in their own portal." },
    ],
    features: [
      { title: "Requests and quotes", body: "Every request and its price, side by side." },
      { title: "Work orders", body: "The job, the address and the time, on a phone." },
      { title: "Showings", body: "Property showings are booked, done and written up." },
      { title: "Client portal", body: "Clients see their quotes, reports and invoices." },
      { title: "Job tracker", body: "A live page that answers “where are you?” before they call." },
      { title: "Mileage", body: "Trips are logged as the work happens." },
    ],
    safeguards: [
      "Clients see their own jobs and nobody else’s.",
      "Quotes are approved in writing, on the quote itself.",
      "Card payments happen on the payment company’s page, not ours.",
    ],
    link: { label: "Visit Delfina Property Solutions", href: "https://delfinasolutions.com" },
    ask: "Talk about your operation",
    need: "Business software / automation",
  },
  {
    slug: "familysignal",
    name: "FamilySignal",
    field: "Families and emergencies",
    seoTitle: "FamilySignal, a family emergency app",
    line: "Helps a family find each other when the phones stop working.",
    title: ["When the signal", "goes, have a plan."],
    summary: "FamilySignal is 888’s own app for the day something goes wrong. One tap says “I’m safe.” The map, the plan and the medical card still open with no signal.",
    status: "Early access, in the phone’s browser",
    owner: "Built and owned by 888.",
    usedBy: "Families in early access, in English and Spanish.",
    mock: "family",
    flowTitle: "What it does on a bad day",
    flow: [
      { title: "Say you’re safe", body: "One tap. Each person shows as safe, needs help, or no news yet." },
      { title: "Open the plan", body: "Meeting points, contacts and medical cards are saved on the phone." },
      { title: "Get there", body: "Offline maps for the cities we cover, with walking directions." },
      { title: "Learn from drills", body: "Practice as a family and see what to fix before it counts." },
    ],
    features: [
      { title: "Family check-ins", body: "See who has answered and who has not. Old news is marked as old." },
      { title: "Offline maps", body: "Street maps and nearby help that open with no signal." },
      { title: "Official alerts", body: "Public warnings in plain language, kept on the phone." },
      { title: "Emergency mode", body: "Opens with no login and no network." },
      { title: "School and work roll call", body: "A group can account for everyone, kept apart from family." },
      { title: "English and Spanish", body: "Every screen, and each phone picks its own." },
    ],
    safeguards: [
      "A message is marked delivered only after it arrives.",
      "Location is shared only when a person agrees, and they can stop.",
      "The medical card shows only what the person chose to show.",
    ],
    limits: "FamilySignal is not an emergency service and does not replace 911. In danger, call 911 first. It has not been independently audited. Sending a message still needs some path out, such as Wi-Fi or cell data; until there is one, a check-in waits and says so.",
    link: { label: "Visit familysignal.app", href: "https://familysignal.app" },
    ask: "Ask about FamilySignal",
    need: "Business software / automation",
  },
  {
    slug: "studio-8",
    name: "Studio 8",
    field: "888’s own platform",
    seoTitle: "Studio 8, the software 888 runs on",
    line: "Where 888’s own team sells, builds and looks after client work.",
    title: ["Sign in.", "See what’s next."],
    summary: "Studio 8 is the platform 888’s own team works in. Each person signs in under their role, sees what’s next, and builds client sites inside it with a manager’s yes.",
    status: "In use at 888",
    owner: "Built and owned by 888, for our own team.",
    usedBy: "888’s team. Clients meet it through their portal, proposals and reports.",
    mock: "studio",
    flowTitle: "How a client moves through it",
    flow: [
      { title: "A lead comes in", body: "It gets a record, an owner and a next step on day one." },
      { title: "They say yes", body: "A private proposal, then the agreement, the signature and the invoice in one place." },
      { title: "The team builds", body: "The site is put together, checked and corrected inside Studio 8." },
      { title: "A manager approves", body: "Only then does the page go out. After launch, reports show how it is doing." },
    ],
    features: [
      { title: "A home page for each role", body: "Sales, design, development, support, manager and owner each open to their own next step." },
      { title: "Site builder", body: "20 building pieces and 6 looks, in English and Spanish, so nobody starts from an empty page." },
      { title: "62 house rules", body: "Learned from work we have already done. The builder checks what a machine can, and a person signs off the rest." },
      { title: "Client records", body: "One page per client: proposals, agreements, invoices and what comes next." },
      { title: "Client portal", body: "Clients see their documents and their site’s numbers without asking." },
      { title: "Review cards", body: "Tap or scan cards that take a customer to the right review page." },
    ],
    safeguards: [
      "People sign in under their own role and see only that role’s work.",
      "Everyday changes, like a bill marked paid or a task moved, can be undone.",
      "Steps that can’t be undone say what will happen first, then ask.",
      "Repeated wrong passwords lock the door.",
      "Its database is backed up every night.",
    ],
    ask: "Ask what we could build for you",
    need: "Business software / automation",
  },
];

export const getSystem = (slug: string) => software.find((system) => system.slug === slug);

/** Other systems, told exactly as the owner approved them on the live site. */
export const alsoBuilt = [
  {
    name: "FortisOne West",
    field: "Construction intelligence",
    body: "A private workspace designed to help teams discover work opportunities, assess locations and review project plans.",
    link: { label: "Discuss a similar system", href: "/#proposal" },
  },
  {
    name: "DELFINA Property Solutions",
    field: "Property services",
    body: "A customer-facing digital platform that brings property care, agent services, drone and media services together in one place.",
    link: { label: "Explore website", href: "https://delfinasolutions.com" },
  },
] as const;
