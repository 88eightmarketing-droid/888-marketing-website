/** Public, owner-approved portfolio. Order is intentional; private portals stay unlinked. */
export type PortfolioProject = {
  key: string;
  name: string;
  kind: string;
  url: string;
  image: string;
  alt: string;
  color: string;
  type: "capture" | "artwork" | "carnitas";
};

export const portfolio: readonly PortfolioProject[] = [
  { key: "carnitas", name: "Carnitas El Rincón", kind: "Restaurant commerce · Multi-location ordering", url: "https://carnitaselrincon.com", image: "/showcase/carnitas-hero.webp", alt: "Carnitas El Rincón signature carnitas taco from the client's site", color: "#46120e", type: "carnitas" },
  { key: "frenemies", name: "Frenemies", kind: "Entertainment · Website & booking experience", url: "https://frenemiesinabox.com", image: "/showcase/frenemies-desktop.jpg", alt: "Frenemies Game Truck website", color: "#29233a", type: "capture" },
  { key: "classeskin", name: "Classé Skin & Sculpt", kind: "Wellness · Digital experience", url: "https://www.classeskin.com", image: "/showcase/classeskin-desktop.jpg", alt: "Classé Skin & Sculpt desktop website", color: "#d0bfa9", type: "capture" },
  { key: "danielherns", name: "Law Offices of Daniel G. Herns", kind: "Professional services · Law firm website", url: "https://danielhernslaw.com", image: "/showcase/danielherns.webp", alt: "Coachella Valley landscape used on the Daniel Herns law firm website", color: "#54463b", type: "artwork" },
  { key: "lalothegiant", name: "Lalo the Giant", kind: "Personal brand · Digital experience", url: "https://lalothegiant.com", image: "/showcase/lalothegiant.webp", alt: "Lalo the Giant portrait from the creator's site", color: "#332a27", type: "artwork" },
  { key: "getkickz", name: "GetKickz", kind: "Streetwear · E-commerce", url: "https://getkickz.com", image: "/showcase/getkickz-desktop.jpg", alt: "GetKickz desktop storefront", color: "#30352e", type: "capture" },
  { key: "empiredetailing", name: "Empire Detailing", kind: "Automotive · Digital experience", url: "https://empiredetailing.com", image: "/showcase/empiredetailing.webp", alt: "Empire Detailing's cinematic vehicle visual", color: "#131c1c", type: "artwork" },
  { key: "jellyceeblends", name: "JellyCee Blends", kind: "Beauty · Personal brand & booking", url: "https://jellyceeblends.com", image: "/showcase/jellyceeblends-desktop.jpg", alt: "JellyCee Blends desktop website", color: "#c7b0a2", type: "capture" },
  { key: "cleanpuppy", name: "Clean Puppy Club", kind: "Pet care · Website & customer experience", url: "https://thecleanpuppyclub.com", image: "/showcase/cleanpuppy-desktop.jpg", alt: "Clean Puppy Club desktop website", color: "#dacab2", type: "capture" },
  { key: "plumbingart", name: "Plumbing Art", kind: "Home services · Website & identity", url: "https://plumbingartbayarea.com", image: "/showcase/plumbingart-desktop.jpg", alt: "Plumbing Art desktop website", color: "#243a40", type: "capture" },
  { key: "tree4less", name: "Trees 4 Less", kind: "Tree service · Website", url: "https://www.tree4less.com", image: "/showcase/tree4less-desktop.jpg", alt: "Trees 4 Less desktop website", color: "#335247", type: "capture" },
];

export const systemCases = [
  {
    name: "DELFINA Property Solutions",
    industry: "Property services",
    description: "A customer-facing digital platform that brings property care, agent services, drone and media services together in one place.",
    workflow: ["Discover services", "Request work", "Coordinate delivery"],
    url: "https://delfinasolutions.com",
    link: "Explore website",
  },
  {
    name: "DelfinaOS",
    industry: "Property operations",
    description: "An operating platform for property service workflows, from job coordination and quotations to field execution and client reporting.",
    workflow: ["Requests & quotes", "Work orders", "Client reporting"],
    url: "#proposal",
    link: "Discuss a similar system",
  },
  {
    name: "AngelesOS",
    industry: "Restaurant operations",
    description: "Restaurant software developed around the Carnitas El Rincón operation, connecting digital ordering and location-level workflows.",
    workflow: ["Online ordering", "Location routing", "Store operations"],
    url: "#proposal",
    link: "Discuss a similar system",
  },
  {
    name: "FortisOne West",
    industry: "Construction intelligence",
    description: "A private workspace designed to help teams discover work opportunities, assess locations and review project plans.",
    workflow: ["Discover work", "Assess the site", "Review plans"],
    url: "#proposal",
    link: "Discuss a similar system",
  },
] as const;

export const additionalWork = [
  { name: "Trail Pushers", url: "https://trailpushers.vercel.app" },
] as const;
