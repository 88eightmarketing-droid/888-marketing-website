
export type Worry = {
  id: string;
  tab: string;
  question: string;
  answer: string;
  today: string;
  growing?: string;
};

export const WORRIES: Worry[] = [
  {
    id: "wifi",
    tab: "Wi-Fi drops",
    question: "What if our store Wi-Fi drops during the lunch rush?",
    answer:
      "Your staff keep taking walk-in orders on the counter tablet. Each order waits safely on the tablet itself and goes out in order as soon as the connection comes back. Sending it again never creates a duplicate, and if the system ever refuses an order for good, the tablet shows it on screen so someone can retry it or type it in again. Nothing disappears quietly.",
    today: "Orders wait on the tablet and are sent when the Wi-Fi returns; any order that needs attention is shown to staff.",
  },
  {
    id: "password",
    tab: "Password guessing",
    question: "What if someone tries to guess a manager's password or tablet PIN?",
    answer:
      "After 5 wrong tries in a row, that login locks itself for a while, so a stranger cannot keep guessing. The lock is remembered even if the system restarts. We are also adding the little eye icon next to password boxes, so your own staff can check what they typed and avoid locking themselves out by mistake.",
    today: "Automatic lock after 5 wrong tries on password and tablet PIN logins.",
    growing: "The show-password eye icon is being finished now and is not on every login yet. Two-step login codes or security keys for owners are a big-chain upgrade.",
  },
  {
    id: "card",
    tab: "Card safety",
    question: "What if a customer asks whether their credit card is safe?",
    answer:
      "Your website never asks customers to type in a card number, and no card numbers are kept on your website or on our servers. Today customers pay with cash or card at the counter or at the door, just like a normal visit. When online card payments are added, they will go through established payment companies such as Stripe or Square, the same kind of companies major chains rely on.",
    today: "No card numbers are collected or stored by your website or our servers.",
  },
  {
    id: "update",
    tab: "Friday update",
    question: "What if a new update goes live on a busy Friday?",
    answer:
      "Before any change reaches your live site, it goes through automatic quality checks and more than a thousand built-in tests across our systems. If something fails, the change does not go out. Right after a release we open the live pages ourselves to make sure everything still works, and if a problem ever slips through, the previous working version can be put back quickly.",
    today: "Automatic checks and tests before every release, and a live check right after.",
  },
  {
    id: "staff",
    tab: "Manager leaves",
    question: "What if a manager leaves or a store iPad goes missing?",
    answer:
      "Each staff member has a job role, and each role can only reach what that job needs. An employee can mark items sold out and handle daily tasks, while menu, price, and sensitive setting changes stay with owners and managers. A missing iPad is only useful to someone who knows a login, and that login locks after 5 wrong tries.",
    today: "Staff permissions are separated by role: owner, manager, and employee.",
    growing: "Big-chain upgrades add one-tap remote sign-out of a lost device, store iPads locked to just the store app, and a full history of who changed what.",
  },
  {
    id: "database",
    tab: "Database problem",
    question: "What if our database has a problem?",
    answer:
      "Every night, an automatic copy of your store records, including orders and sales, is saved in private storage kept separate from your live system, and the last 30 days of copies are kept. If something goes wrong, your records can be brought back from one of those copies.",
    today: "A nightly automatic copy of your records, saved separately from the live system.",
    growing: "Scheduled practice runs that restore a backup on a timer, to prove recovery works, are a big-chain upgrade.",
  },
];

export const COMPARISON_ROWS: string[][] = [
  ["Private, locked connections", "Yes, every page", "Same"],
  ["Automatic lock after 5 wrong password or PIN tries", "Yes", "Same"],
  ["Staff permissions separated by role", "Yes", "Plus a full history of every change"],
  ["Nightly automatic copy of your records", "Yes, last 30 days kept", "Plus scheduled restore practice runs"],
  ["Walk-in orders kept safe when Wi-Fi drops", "Yes", "Same"],
  ["Automatic testing before every update", "Yes", "Plus extra automatic security scans"],
  ["No card numbers stored", "Yes", "Plus online card payments through established payment companies"],
  ["Show-password eye icon on logins", "Being added now", "Same"],
  ["Two-step login codes or security keys for owners", "Not yet", "Available"],
  ["Store iPads that lock themselves when left idle", "Not yet", "Available"],
  ["Store iPads locked to the store app, with no shared personal Apple account", "Not yet", "Available"],
  ["One-tap remote sign-out of a lost or former staff device", "Not yet", "Available"],
];

export const FAQ = [
  {
    title: "Do I need to know anything about technology?",
    detail: "No. We set it up, watch it, and handle updates and checks. You and your team just use the tablets and the owner screens.",
  },
  {
    title: "Who owns my restaurant's information?",
    detail: "You do. Your menu, orders, and records belong to your restaurant, and only approved people on your team can reach the parts their job needs.",
  },
  {
    title: "Can a customer see another customer's details?",
    detail: "No. Customer and store records are kept apart inside the system, and a customer only ever sees their own order.",
  },
  {
    title: "What does it cost to get the big-chain upgrades?",
    detail: "They are optional add-ons you can choose as you grow, for example when you open more locations. We will walk you through which ones make sense for you.",
  },
  {
    title: "Who do I call if something goes wrong?",
    detail: "You call us. 888 Marketing looks after your system, checks it after every update, and helps your team through any problem.",
  },
];

