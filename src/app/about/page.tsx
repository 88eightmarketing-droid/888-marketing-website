import type { Metadata } from "next";
import Link from "next/link";
import { about } from "@/data/company";
import { Arrow, NextStep, PageHero, SitePage } from "@/site/Frame";

export const metadata: Metadata = {
  title: "About",
  description: "888 Marketing is a software company and marketing agency in San Jose, California, owned and run by Marco Garcia.",
  alternates: { canonical: "/about" },
  openGraph: { title: "About · 888 Marketing", url: "/about" },
};

export default function AboutPage() {
  return (
    <SitePage>
      <PageHero kicker="About 888" title={<>One team.<br /><em>Both halves.</em></>} text={about.lead} />
      <section className="p-section" aria-labelledby="story-title">
        <div className="p-wrap s-story"><h2 id="story-title" className="s-h2">Why we do both.</h2><div>{about.body.map((text) => <p key={text}>{text}</p>)}</div></div>
      </section>
      <section className="p-section s-alt" aria-labelledby="check-title">
        <div className="p-wrap"><h2 id="check-title" className="s-h2">Don’t take our word for it.</h2><div className="s-features">{about.checks.map((item) => <article key={item.title}><h3>{item.title}</h3><p>{item.body}</p><Link className="p-textlink" href={item.link.href}>{item.link.label} <Arrow /></Link></article>)}</div></div>
      </section>
      <NextStep title="Talk to the owner." text="Call, write or send the form. You will hear from the people who do the work." />
    </SitePage>
  );
}
