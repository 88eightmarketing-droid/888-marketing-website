import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { serviceVisuals } from "@/data/portfolio";
import { services, systems } from "@/data/site";
import { Arrow, NextStep, PageHero, SitePage } from "@/site/Frame";

export const metadata: Metadata = {
  title: "Services",
  description: "Websites, Google and local search, photos and film, and brand identity, plus the booking, ordering and follow-up systems behind them.",
  alternates: { canonical: "/services" },
  openGraph: { title: "Services · 888 Marketing", url: "/services" },
};

export default function ServicesPage() {
  return (
    <SitePage>
      <PageHero kicker="Services" title={<>One team<br /><em>for all of it.</em></>} text="Design, search, photos, film and software, planned together. Take one part or the whole thing." />
      <section className="p-section p-services" aria-label="What we do">
        <div className="p-wrap">
          <div className="p-service-grid">
            {services.items.map((service) => {
              const visual = serviceVisuals[service.id];
              return <article className="p-service" key={service.id} id={service.id}>
                <a className={`p-service-image p-service-${visual.mode}`} href={visual.url} target="_blank" rel="noreferrer" aria-label={visual.caption}>
                  <Image src={visual.image} alt={visual.alt} fill sizes="(max-width: 630px) 90vw, 45vw" />
                  <span className="p-service-media-link" aria-hidden="true">↗</span>
                </a>
                <p className="p-visual-caption">{visual.caption}</p>
                <div className="p-service-copy"><p className="p-kicker">{service.kicker}</p><h2>{service.title}</h2><p>{service.body}</p><ul>{service.points.map((point) => <li key={point}>{point}</li>)}</ul></div>
              </article>;
            })}
          </div>
        </div>
      </section>
      <section className="p-section p-systems" id="systems" aria-labelledby="systems-title">
        <div className="p-wrap">
          <h2 id="systems-title" className="s-h2">The systems behind it.</h2>
          <div className="p-systems-grid">{systems.items.map((item) => <article key={item.title}><div><h3>{item.title}</h3><p>{item.body}</p></div></article>)}</div>
          <Link className="p-textlink s-more-dark" href="/software">See software we already built <Arrow /></Link>
        </div>
      </section>
      <NextStep title="Not sure which one you need?" text="Tell us what you want to change. We’ll say what we would do first, and what can wait." />
    </SitePage>
  );
}
