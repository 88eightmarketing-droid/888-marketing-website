/**
 * What 888 does today to protect the software it builds.
 *
 * Rules: today only. No certification, no guarantee, no "unhackable", no
 * description of how a named client's protection works, and no open gap of
 * anyone's. Each line was checked against running code on 24 Dec 2026.
 */
export const security = {
  title: ["Security is part", "of the build."],
  text: "Protection is not something we add at the end. Here is what we do today, in plain words.",
  scope: "Not every project needs every item. Your proposal lists the ones yours gets.",
  groups: [
    {
      id: "people",
      title: "The right people get in",
      items: [
        { title: "Access by role", body: "A cashier, a manager and an owner each see their own work. The server checks it every time, not only the screen." },
        { title: "Lockout after wrong tries", body: "Repeated wrong passwords or PINs stop working, so nobody can sit and guess." },
        { title: "Service keys stay on the server", body: "Passwords and service keys are never sent to a customer’s browser." },
      ],
    },
    {
      id: "information",
      title: "Your information stays yours",
      items: [
        { title: "Encrypted connections", body: "Everything between a phone and our servers travels over HTTPS." },
        { title: "Records kept apart", body: "Rules inside the database keep one group’s records away from another’s." },
        { title: "Card payments handled by Stripe", body: "Customers type card numbers on the payment company’s page. We do not store them." },
      ],
    },
    {
      id: "mistakes",
      title: "Mistakes don’t become disasters",
      items: [
        { title: "Double taps are harmless", body: "Pressing twice does not send two orders or two invoices." },
        { title: "Works through a bad connection", body: "Where the job needs it, work is saved on the device and sent when the internet is back." },
        { title: "Backups, and a way back", body: "Your proposal says what is backed up and how often. The last working version is kept, ready if a new one misbehaves." },
      ],
    },
  ],
  ai: {
    title: "What AI lets us check.",
    text: "Reading every line of a system used to take a team and a long invoice. AI now does the reading. A person reviews what it finds and decides what changes.",
    items: [
      { title: "The code", body: "It reads the whole system and looks for doors left open, not just a sample." },
      { title: "The parts we use", body: "It compares the building blocks inside your software with public lists of known problems." },
      { title: "Who can see what", body: "It checks database permissions, table by table, for anything wider than it should be." },
      { title: "Every release", body: "Tests and a full build have to pass before a new version goes out." },
    ],
  },
  honest: {
    title: "What we don’t claim.",
    items: [
      "No system is impossible to break into. Anyone who says so is selling something.",
      "888 does not hold a security certificate such as SOC 2.",
      "Our own checks are not an outside audit. If you need one, we will work with the auditor you choose.",
    ],
  },
  report: "Found a problem in something we built? Write to us and tell us what you saw. We read it and answer.",
};

/**
 * Checks a client can order. While this is empty, nothing is shown. Add one
 * and the section appears on /security by itself.
 */
export const securityChecks: { title: string; body: string }[] = [];
