/*
 * 888 Marketing homepage copy — "the studio" (30 Nov 2026).
 *
 * The owner asked for the site to look "less AI, more artistic and clean".
 * What read as AI on the premiere: a 3D chrome opener, a dark house, heavy
 * bold type on black, red-dot eyebrows, generated imagery. This page is
 * an editorial studio page instead: white, a strict grid, hairlines, and the
 * clients' real sites as the only pictures.
 *
 * Never on our own marketing: "built before you pay", "free", "DM SITE" or
 * other pay-later selling (owner, 2 Dec 2026). Pitches still go out; we just do not
 * advertise them. Positioning: a design studio for coded websites and apps.
 * Reach: businesses worldwide, not "local" or "Bay Area" (owner, 30 Nov 2026).
 * Claims rules hold: no awards, ratings, client counts or results figures.
 * Proof is the work, live on the clients' own domains. Business email is not
 * included (Google Workspace, billed by Google).
 */

import { reels, type Reel } from "@/site/film/reels";

export const studioNav = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
];

export const studioCta = "Start a project";

export const intro = {
  place: ["888 Marketing", "Design studio", "For businesses worldwide"],
  title: ["Make your", "phone ring."],
  text: "We design websites, brands and the films behind them for businesses anywhere that intend to lead their market. Every project starts as a conversation and a written proposal.",
};

/** How each project sits on the grid. Three picture sizes only: full, wide, tall. */
export type Placement = "full" | "offset" | "pair";

export interface Project {
  n: string;
  reel: Reel;
  placement: Placement;
}

const pick = (id: string) => {
  const r = reels.find((x) => x.id === id);
  if (!r) throw new Error(`No reel ${id}`);
  return r;
};

export const work: { title: string; note: string; projects: Project[] } = {
  title: "Selected work",
  note: "Live on the clients’ own domains. Every screen below is a recording of the real site.",
  projects: [
    { n: "01", reel: pick("jelly"), placement: "full" },
    { n: "02", reel: pick("rincon"), placement: "offset" },
    { n: "03", reel: pick("fren"), placement: "full" },
    { n: "04", reel: pick("herns"), placement: "offset" },
    { n: "05", reel: pick("trailpushers"), placement: "full" },
    { n: "06", reel: pick("classe-book"), placement: "offset" },
    { n: "07", reel: pick("classe-site"), placement: "offset" },
  ],
};

export const services = {
  title: "What we make",
  items: [
    { n: "A", name: "Websites", line: "Designed from the business itself, fast on a phone, one clear action on every screen.", points: ["Design and build", "Booking, menus, ordering", "Hosting and care"] },
    { n: "B", name: "Brand", line: "A mark that holds up on a sign, a cup and an avatar, with the kit to use it.", points: ["Logo and identity", "Brand kit", "Print and signage"] },
    { n: "C", name: "Google and Maps", line: "The profile, the map pin and the listings, set up properly and handed to you.", points: ["Google Business Profile", "Listings and reviews", "Ads, when you want calls now"] },
    { n: "D", name: "Film and content", line: "The business’s own pictures, graded and cut, posted every week in its own look.", points: ["Site films", "Reels and posts", "Publishing"] },
  ],
};

export const steps = {
  title: "Process",
  items: [
    { n: "01", name: "Conversation", body: "A short call about the business, the customer and what should change." },
    { n: "02", name: "Proposal", body: "The plan, the timeline and one price, in writing." },
    { n: "03", name: "Design", body: "Shown on your phone as it takes shape, the way your customers will see it." },
    { n: "04", name: "Launch", body: "Live on your domain, listings connected, looked after from then on." },
  ],
};

export const contact = {
  title: ["Let’s make your", "phone ring."],
  text: "Tell us about the business. We reply with a plan and one price, in writing. Nothing is charged before you agree to it.",
};

export const colophon = [
  "Hosting is included with every site.",
  "Business email at your own domain runs through Google Workspace, billed by Google.",
];
