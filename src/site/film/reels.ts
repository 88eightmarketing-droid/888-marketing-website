/**
 * The pieces in the work film. Real 888 work only, paying clients live on
 * their own domains (owner's rule, 8 Nov 2026). Exception the owner asked for on
 * 25 Nov: Trail Pushers, live on its preview address until its domain is set. Clips are cut from
 * the films we made (agency-previews/docs/leads) and the site recordings
 * (public/showcase) into public/film. Copy names the company, never the owner.
 */

export interface Clip { mp4: string; jpg: string }
export interface Reel {
  id: string;
  kind: string;
  title: string;
  body: string;
  client: string;
  domain: string;
  url: string;
  layout: "full" | "kit" | "pair";
  wide: Clip;
  tall: Clip;
  tall2?: Clip;
  ground: string;
  focus?: string;
  /** What 888 made for it, in credit order. Only what was delivered. */
  credits: string[];
  kit?: { src: string; x: string; y: string; r: number }[];
}

const c = (name: string): Clip => ({ mp4: `/film/${name}.mp4`, jpg: `/film/${name}.jpg` });

export const reels: Reel[] = [
  {
    id: "jelly",
    credits: ["Website", "Booking", "Site film"],
    kind: "Website",
    title: "Built to be\nthe first call.",
    body: "A San Francisco barber's site, designed from her own work: her cuts, her colours, booking in one tap.",
    client: "JellyCee Blends",
    domain: "jellyceeblends.com",
    url: "https://jellyceeblends.com",
    layout: "full",
    wide: c("jelly-wide"),
    tall: c("jelly-tall"),
    ground: "#ff2fa0",
  },
  {
    id: "herns",
    credits: ["Website", "Intake form"],
    kind: "Website",
    title: "A law office,\nclear at a glance.",
    body: "Personal injury and business litigation in La Quinta: what to do after an accident, then a call or a three-step form.",
    client: "Law Offices of Daniel G. Herns",
    domain: "danielhernslaw.com",
    url: "https://danielhernslaw.com",
    layout: "full",
    wide: c("herns-wide"),
    tall: c("herns-tall"),
    ground: "#1c2a3d",
  },
  {
    id: "fren",
    credits: ["Website", "Party invites", "Ads"],
    kind: "System",
    title: "Invites that\nplay like a game.",
    body: "For a game truck: the parent builds the invite, guests RSVP in three taps and play while they wait, the host sees who is coming.",
    client: "Frenemies Game Truck",
    domain: "frenemiesinabox.com",
    url: "https://frenemiesinabox.com",
    layout: "full",
    wide: c("fren-wide"),
    tall: c("fren-tall"),
    ground: "#120a1c",
  },
  {
    id: "rincon",
    credits: ["Website", "Brand kit", "20 store pages", "Review cards"],
    kind: "Website",
    title: "Twenty stores,\none front door.",
    body: "For a family carnitas chain: the nearest store in one search, the menu by the pound, party trays, in English and Spanish.",
    client: "Carnitas El Rincón",
    domain: "carnitaselrincon.com",
    url: "https://carnitaselrincon.com",
    layout: "full",
    wide: c("rincon-wide"),
    tall: c("rincon-tall"),
    ground: "#c8102e",
  },
  {
    id: "trailpushers",
    credits: ["Website", "Logo", "Hero film", "Merch"],
    kind: "Website · Brand",
    title: "Built from\nthe dirt up.",
    body: "For an off-road crew: their own footage, every rig credited to its owner, the routes they run and the merch drop. The logo, sharpened.",
    client: "Trail Pushers",
    domain: "trailpushers.vercel.app",
    url: "https://trailpushers.vercel.app",
    layout: "full",
    wide: c("trailpushers-wide"),
    tall: c("trailpushers-tall"),
    ground: "#0b0b0c",
  },
  {
    id: "classe-book",
    credits: ["Website", "Booking", "Gift cards"],
    kind: "Booking",
    title: "Booked in\nthree taps.",
    body: "A private cryo studio in San Jose: choose a ritual, pick a time, done. Gift cards for the season, on the same site.",
    client: "Classé Skin & Sculpt",
    domain: "classeskin.com",
    url: "https://www.classeskin.com",
    layout: "full",
    wide: c("classe-book-wide"),
    tall: { mp4: "/showcase/classeskin-phone.mp4", jpg: "/showcase/classeskin-phone.jpg" },
    ground: "#0b0b0c",
  },
  {
    id: "classe-site",
    credits: ["Website", "Booking", "Gift cards"],
    kind: "Website",
    title: "Four rooms,\none quiet site.",
    body: "The new Classé: every ritual with its price, the four rooms, booking and gift cards, in the studio's own dark, warm light.",
    client: "Classé Skin & Sculpt",
    domain: "classeskin.com",
    url: "https://www.classeskin.com",
    layout: "full",
    wide: c("classe-site-wide"),
    tall: c("classe-site-tall"),
    ground: "#0b0b0c",
  },
  {
    id: "classe-reels",
    credits: ["Reels", "Posts", "Publishing"],
    kind: "Content",
    title: "Posted every week,\nin the brand.",
    body: "Reels and posts made in the studio's own look, approved by the owner, posted to Facebook, Instagram and YouTube from one place.",
    client: "Classé Skin & Sculpt",
    domain: "@classeskin",
    url: "https://www.instagram.com/classeskin/",
    layout: "pair",
    wide: c("classe-day"),
    tall: c("classe-day"),
    tall2: c("classe-launch"),
    ground: "#0b0b0c",
  },
];
