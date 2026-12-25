/**
 * Who 888 is, how to reach it, and the one call to action.
 *
 * Claims rules (same as site.ts): nothing here may state insurance, a
 * certification, an award, a team size, years in business or a client result
 * unless there is a document behind it. If it is not true today, it is not here.
 */
export const SITE = "https://www.888marketing.net";

export const company = {
  name: "888 Marketing",
  owner: "Marco Garcia",
  city: "San Jose, California",
  phone: "408-201-4485",
  phoneHref: "tel:+14082014485",
  email: "info@888marketing.net",
  hours: "Business hours, Pacific time",
};

/** One switch for the word "free" (the Terms page keeps its own legal wording). The step itself ("Start a project") never changes. */
export const FREE_WORDING = true;

export const cta = {
  label: "Start a project",
  href: "/#proposal",
  button: FREE_WORDING ? "Get my free proposal" : "Send my project",
  small: FREE_WORDING ? "No obligation. Nothing is charged before you agree to a written proposal." : "Nothing is charged before you agree to a written proposal.",
  proposalStep: FREE_WORDING ? "The plan, the timeline and one price. Free, and yours to keep either way." : "The plan, the timeline and one price. Yours to keep either way.",
  costAnswer: FREE_WORDING ? " The proposal is free." : "",
};

export const nav = [
  { label: "Software", href: "/software" },
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "Security", href: "/security" },
  { label: "How we work", href: "/how-we-work" },
  { label: "About", href: "/about" },
] as const;

/** Answers a buyer needs before they can say yes inside their own company. */
export const howWeWork = {
  title: "No surprises, in writing.",
  text: "What happens, what you own, who picks up the phone, and what we will not promise.",
  answers: [
    {
      id: "price",
      title: "Price and contract",
      body: "You get one written proposal with the plan, the timeline and the price. Nothing is charged before you agree to it. The renewal price is in the same document, so year two is not a surprise.",
    },
    {
      id: "own",
      title: "What you own",
      body: "A website we build for you is yours, and the domain is registered in your name. Some software, like Angeles OS and FamilySignal, is 888’s own product that you use as a service. Your proposal says which is which before you sign.",
    },
    {
      id: "support",
      title: "Support",
      body: "You talk to the people who built it. Support runs in business hours, Pacific time. If your operation needs longer cover, tell us and we will answer that in the proposal, not after launch.",
    },
    {
      id: "changes",
      title: "Changes after launch",
      body: "New versions are tested on a private copy first. You see a change before your customers do, and the version before it is kept so we can go back to it.",
    },
    {
      id: "access",
      title: "Accessibility",
      body: "We build toward WCAG 2.2 AA, the common standard for people who use a keyboard, a screen reader or larger text. It is our target, not a certificate. If something is hard to use, tell us and we will fix it.",
    },
    {
      id: "paperwork",
      title: "Vendor paperwork",
      body: "If your company needs a security questionnaire, a non-disclosure agreement or vendor forms, send them early. We answer line by line, and where the answer is “not yet” we say so.",
    },
    {
      id: "ai",
      title: "How we use AI",
      body: "We use AI tools to write, test and review software. A person decides what is built, checks it and approves what goes live.",
    },
  ],
};

export const about = {
  title: "The people behind the screen.",
  lead: "888 Marketing is owned and run by Marco Garcia in San Jose, California.",
  body: [
    "A good website brings people in. Then someone has to take the order, plan the crew, send the invoice and answer the customer.",
    "We build for both moments. One team designs what your customers see and makes the software your people use all day, so the two halves fit.",
    "We run our own business on our own software. When something is slow or confusing, we feel it before you do.",
  ],
  checks: [
    { title: "Open the work", body: "The websites we show are open to everyone. Click any of them.", link: { label: "See the work", href: "/work" } },
    { title: "Read how we protect it", body: "What we do today, in plain words, and what we do not claim.", link: { label: "Read about security", href: "/security" } },
    { title: "Know the terms first", body: "Price, ownership, support and paperwork, before the first call.", link: { label: "See how we work", href: "/how-we-work" } },
  ],
};
