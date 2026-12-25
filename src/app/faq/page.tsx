import type { Metadata } from "next";
import { ReadingPage } from "../legal";
import { faq } from "@/data/site";

export const metadata: Metadata = { title: "Questions", description: "What a project with 888 costs, how long it takes, what you own, whether we make our own software, and what happens if something breaks.", alternates: { canonical: "/faq" } };
export default function FAQ() {
  return <ReadingPage title="Questions.">{faq.items.filter(item => item.q !== "Who made the pictures on this page?").map(item => <details key={item.q}><summary>{item.q}</summary><p>{item.a}</p></details>)}</ReadingPage>;
}
