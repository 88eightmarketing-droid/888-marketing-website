/** Public, owner-approved portfolio. Order is intentional; private portals stay unlinked. */
export type PortfolioProject = {
  key: string;
  name: string;
  kind: string;
  url: string;
  image: string;
  alt: string;
  color: string;
  film?: string;
};

export const portfolio: readonly PortfolioProject[] = [
  { key: "carnitas", name: "Carnitas El Rincón", kind: "Restaurant commerce · Multi-location ordering", url: "https://carnitaselrincon.com", image: "/showcase/carnitas-desktop.jpg", alt: "Carnitas El Rincón restaurant website with online ordering and catering", color: "#5E231D" },
  { key: "frenemies", name: "Frenemies", kind: "Entertainment · Website & booking experience", url: "https://frenemiesinabox.com", image: "/showcase/frenemies-desktop.jpg", alt: "Frenemies Game Truck website", color: "#231F30" },
  { key: "classeskin", name: "Classé Skin & Sculpt", kind: "Wellness · Digital experience", url: "https://www.classeskin.com", image: "/showcase/classeskin-desktop.jpg", alt: "Classé Skin & Sculpt desktop website", color: "#CFC1AE", film: "/showcase/classeskin-desktop.mp4" },
  { key: "danielherns", name: "Law Offices of Daniel G. Herns", kind: "Professional services · Law firm website", url: "https://danielhernslaw.com", image: "/showcase/danielherns-desktop.jpg", alt: "Daniel Herns law firm website with consultation intake", color: "#2C3B48" },
  { key: "lalothegiant", name: "Lalo the Giant", kind: "Personal brand · Digital experience", url: "https://lalothegiant.com", image: "/showcase/lalothegiant-desktop.jpg", alt: "The cinematic opening scene of Lalo the Giant’s interactive site", color: "#262421" },
  { key: "getkickz", name: "GetKickz", kind: "Streetwear · Sneaker release calendar & drops", url: "https://getkickz.com", image: "/showcase/getkickz-desktop.jpg", alt: "GetKickz sneaker release calendar and streetwear drops website", color: "#1E1C1A", film: "/showcase/getkickz-desktop.mp4" },
  { key: "empiredetailing", name: "Empire Detailing", kind: "Automotive · Digital experience", url: "https://empiredetailing.com", image: "/showcase/empiredetailing-desktop.jpg", alt: "Empire Detailing’s cinematic desktop website", color: "#1E2223" },
  { key: "jellyceeblends", name: "JellyCee Blends", kind: "Beauty · Personal brand & booking", url: "https://jellyceeblends.com", image: "/showcase/jellyceeblends-desktop.jpg", alt: "JellyCee Blends desktop website", color: "#C9B5A8", film: "/showcase/jellyceeblends-desktop.mp4" },
  { key: "cleanpuppy", name: "Clean Puppy Club", kind: "Pet care · Website & customer experience", url: "https://thecleanpuppyclub.com", image: "/showcase/cleanpuppy-desktop.jpg", alt: "Clean Puppy Club desktop website", color: "#D9CCB8", film: "/showcase/cleanpuppy-desktop.mp4" },
  { key: "tree4less", name: "Trees 4 Less", kind: "Tree service · Website", url: "https://www.tree4less.com", image: "/showcase/tree4less-desktop.jpg", alt: "Trees 4 Less desktop website", color: "#2D453B" },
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

/** Real client work, captured from published sites or sourced from the client's public archive. */
export const serviceVisuals: Record<string, { image: string; alt: string; caption: string; mode: "screen" | "locator" | "photo"; url: string }> = {
  websites: { image: "/showcase/classeskin-desktop.jpg", alt: "Classé Skin & Sculpt desktop website", caption: "Classé Skin & Sculpt · Digital experience", mode: "screen", url: "https://www.classeskin.com" },
  google: { image: "/showcase/carnitas-locator.jpg", alt: "Carnitas El Rincón's live restaurant locator, showing store cards and interactive map pins", caption: "Carnitas El Rincón · Location discovery", mode: "locator", url: "https://carnitaselrincon.com/locations" },
  content: { image: "/showcase/lalo-on-set.webp", alt: "Lalo the Giant on set beside a cinema camera, from his published photography archive", caption: "Lalo the Giant · Client photography archive", mode: "photo", url: "https://lalothegiant.com" },
  brand: { image: "/showcase/jellyceeblends-desktop.jpg", alt: "JellyCee Blends' vivid pink digital brand experience", caption: "JellyCee Blends · Digital brand expression", mode: "screen", url: "https://jellyceeblends.com" },
};
