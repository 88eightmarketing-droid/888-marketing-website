import type { Metadata } from "next";
import Link from "next/link";
import { alsoBuilt, software } from "@/data/software";
import { systems } from "@/data/site";
import { Arrow, NextStep, PageHero, SitePage } from "@/site/Frame";
import SystemMock from "@/site/mocks/SystemMock";

export const metadata: Metadata = {
  title: "Software we built",
  description: "Angeles OS for restaurants, DelfinaOS for property services, FamilySignal for families and Studio 8 for our own team. See what each one does and who uses it.",
  alternates: { canonical: "/software" },
  openGraph: { title: "Software we built · 888 Marketing", url: "/software" },
};

export default function SoftwarePage() {
  return (
    <SitePage>
      <PageHero kicker="Our software" title={<>Software people<br /><em>use at work.</em></>} text="We don’t only design websites. These are systems we built, that people sign in to and rely on. Here is what each one does." />
      <section className="p-section s-list" aria-label="Systems">
        <div className="p-wrap">
          {software.map((system) => (
            <article key={system.slug} className="s-row">
              <div className="s-row-copy">
                <p className="p-kicker">{system.field}</p>
                <h2>{system.name}</h2>
                <p className="s-lead">{system.summary}</p>
                <dl><div><dt>Status</dt><dd>{system.status}</dd></div><div><dt>Used by</dt><dd>{system.usedBy}</dd></div><div><dt>Owner</dt><dd>{system.owner}</dd></div></dl>
                <Link className="p-textlink" href={`/software/${system.slug}`}>See how {system.name} works <Arrow /></Link>
              </div>
              <div className="s-row-art"><SystemMock id={system.mock} /></div>
            </article>
          ))}
        </div>
      </section>
      <section className="p-section p-systems" aria-labelledby="also-title">
        <div className="p-wrap">
          <h2 id="also-title" className="s-h2">Also built by 888.</h2>
          <div className="s-also">
            {alsoBuilt.map((item) => <article key={item.name}><p className="p-case-industry">{item.field}</p><h3>{item.name}</h3><p>{item.body}</p>{item.link.href.startsWith("https://") ? <a className="p-case-link" href={item.link.href} target="_blank" rel="noreferrer">{item.link.label} <Arrow diagonal /></a> : <Link className="p-case-link" href={item.link.href}>{item.link.label} <Arrow /></Link>}</article>)}
          </div>
          <h2 className="p-capability-title">Parts we can build into yours</h2>
          <div className="p-systems-grid">{systems.items.map((item) => <article key={item.title}><div><h3>{item.title}</h3><p>{item.body}</p></div></article>)}</div>
        </div>
      </section>
      <NextStep title="What slows your team down?" text="Tell us the job that takes too many calls, papers or people. We’ll tell you if software can fix it." />
    </SitePage>
  );
}
