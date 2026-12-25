/**
 * Proof a visitor can open and check.
 *
 * Rules: each line is something anyone can see on the client's own public site,
 * read there on December 24, 2026. No results, visitor numbers, quotes or star
 * ratings unless the client has said yes to that exact line in writing. A
 * client's own reviews are about the client, not about 888, so they stay off.
 */
export const proof = {
  title: ["Don’t take our word", "for it. Open it."] as [string, string],
  text: "These are clients’ websites, open to everyone today. Here is what a customer can do on each one.",
  checked: "We opened each site and checked these lines on December 24, 2026.",
  promise: "We publish a client’s numbers or words only when that client says yes.",
};

/** What a customer can do there. Keyed like portfolio.ts. */
export const canDo: Record<string, string[]> = {
  carnitas: ["Pick from 20 open restaurants, each with its own page, hours and directions", "Order a party tray online, for 15 to 100 people", "Read it in English or Spanish"],
  frenemies: ["Check a party date with a short form", "Call or text to ask about a date"],
  classeskin: ["Book a treatment online", "Buy a gift card"],
  danielherns: ["Ask for a consultation one step at a time", "Call the office with one tap"],
  getkickz: ["See sneaker release dates by day", "Get the style code, the retail price and where to buy"],
  cleanpuppy: ["See prices and ask for a time", "Read it in English or Spanish"],
};

/** The four on the home page, in the owner's order. */
export const homeProof = ["carnitas", "frenemies", "classeskin", "danielherns"] as const;
