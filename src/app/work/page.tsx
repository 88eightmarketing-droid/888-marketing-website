import type { Metadata } from "next";
import { additionalWork, portfolio } from "@/data/portfolio";
import { proof } from "@/data/proof";
import { Arrow, NextStep, PageHero, SitePage } from "@/site/Frame";
import WorkCard from "@/site/WorkCard";

export const metadata: Metadata = {
  title: "Client work",
  description: "Websites 888 built that are open to everyone today, from restaurants and wellness to law and pet care, and what a customer can do on them.",
  alternates: { canonical: "/work" },
  openGraph: { title: "Client work · 888 Marketing", url: "/work" },
};

export default function WorkPage() {
  return (
    <SitePage>
      <PageHero kicker="Client work" title={<>Live today.<br /><em>Open any of them.</em></>} text={proof.text} />
      <section className="p-section p-work" aria-label="Client websites">
        <div className="p-wrap">
          <div className="p-project-grid">{portfolio.map((project) => <WorkCard key={project.key} project={project} level="h2" />)}</div>
          <aside className="p-more-work" aria-label="Additional work"><h2>More client work.</h2><div>{additionalWork.map(({ name, url }) => <a key={url} href={url} target="_blank" rel="noreferrer">{name} <Arrow diagonal /></a>)}</div></aside>
          <p className="s-proof-note">{proof.promise} {proof.checked}</p>
        </div>
      </section>
      <NextStep title="Yours could be next." text="Tell us what your customers should be able to do. We reply with a plan and one price, in writing." />
    </SitePage>
  );
}
