import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SITE } from "@/data/company";
import { getSystem, software } from "@/data/software";
import { Arrow, NextStep, PageHero, SitePage } from "@/site/Frame";
import SystemMock from "@/site/mocks/SystemMock";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return software.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const system = getSystem((await params).slug);
  if (!system) return {};
  const path = `/software/${system.slug}`;
  return {
    title: system.seoTitle,
    description: system.summary,
    alternates: { canonical: path },
    openGraph: { title: `${system.name} · 888 Marketing`, description: system.line, url: path },
  };
}

export default async function SystemPage({ params }: Props) {
  const system = getSystem((await params).slug);
  if (!system) notFound();
  const others = software.filter((item) => item.slug !== system.slug);
  const jsonLd = {
    "@context": "https://schema.org", "@type": "SoftwareApplication", name: system.name, description: system.summary,
    applicationCategory: "BusinessApplication", operatingSystem: "Web", url: `${SITE}/software/${system.slug}`,
    creator: { "@type": "Organization", name: "888 Marketing", url: SITE },
  };
  return (
    <SitePage>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <PageHero kicker={`${system.name} · ${system.field}`} title={<>{system.title[0]}<br /><em>{system.title[1]}</em></>} text={system.summary}><SystemMock id={system.mock} /></PageHero>

      <section className="s-facts" aria-label={`About ${system.name}`}>
        <dl className="p-wrap"><div><dt>Status</dt><dd>{system.status}</dd></div><div><dt>Used by</dt><dd>{system.usedBy}</dd></div><div><dt>Owner</dt><dd>{system.owner}</dd></div></dl>
      </section>

      <section className="p-section" aria-labelledby="flow-title">
        <div className="p-wrap">
          <h2 id="flow-title" className="s-h2">{system.flowTitle}.</h2>
          <ol className="s-flow">{system.flow.map((step) => <li key={step.title}><h3>{step.title}</h3><p>{step.body}</p></li>)}</ol>
        </div>
      </section>

      <section className="p-section s-alt" aria-labelledby="features-title">
        <div className="p-wrap">
          <h2 id="features-title" className="s-h2">What it does.</h2>
          <div className="s-features">{system.features.map((feature) => <article key={feature.title}><h3>{feature.title}</h3><p>{feature.body}</p></article>)}</div>
        </div>
      </section>

      <section className="p-section" aria-labelledby="safe-title">
        <div className="p-wrap s-safe">
          <div><h2 id="safe-title" className="s-h2">Safeguards built in.</h2><Link className="p-textlink" href="/security">How 888 handles security <Arrow /></Link></div>
          <ul>{system.safeguards.map((item) => <li key={item}>{item}</li>)}</ul>
          {system.limits && <p className="s-limits"><b>Please know.</b> {system.limits}</p>}
          {system.link && <a className="p-textlink s-visit" href={system.link.href} target="_blank" rel="noreferrer">{system.link.label} <Arrow diagonal /></a>}
        </div>
      </section>

      <NextStep title="Want something like this?" text="Tell us how your business runs today. We reply with a plan and one price, in writing." label={system.ask} />

      <nav className="s-others" aria-label="Other software"><div className="p-wrap">{others.map((item) => <Link key={item.slug} href={`/software/${item.slug}`}><small>{item.field}</small><b>{item.name}</b><span>{item.line}</span></Link>)}</div></nav>
    </SitePage>
  );
}
