import type { Metadata } from "next";
import Link from "next/link";
import { company } from "@/data/company";
import { security, securityChecks } from "@/data/security";
import { Arrow, NextStep, PageHero, SitePage } from "@/site/Frame";

export const metadata: Metadata = {
  title: "Security",
  description: "How 888 protects the software it builds: access by role, encrypted connections, backups and AI-assisted checks, plus what we do not claim.",
  alternates: { canonical: "/security" },
  openGraph: { title: "Security · 888 Marketing", url: "/security" },
};

export default function SecurityPage() {
  return (
    <SitePage>
      <PageHero kicker="Security" title={<>{security.title[0]}<br /><em>{security.title[1]}</em></>} text={security.text} />
      <section className="p-section" aria-labelledby="today-title">
        <div className="p-wrap">
          <div className="p-section-heading"><h2 id="today-title">What we do today.</h2><p>{security.scope}</p></div>
          {security.groups.map((group) => (
            <div className="s-group" key={group.id}><h3>{group.title}</h3><div>{group.items.map((item) => <article key={item.title}><h4>{item.title}</h4><p>{item.body}</p></article>)}</div></div>
          ))}
        </div>
      </section>
      <section className="p-section p-systems" aria-labelledby="ai-title">
        <div className="p-wrap">
          <div className="p-section-heading"><h2 id="ai-title">{security.ai.title}</h2><p>{security.ai.text}</p></div>
          <div className="p-systems-grid">{security.ai.items.map((item) => <article key={item.title}><div><h3>{item.title}</h3><p>{item.body}</p></div></article>)}</div>
        </div>
      </section>
      {securityChecks.length > 0 && (
        <section className="p-section" id="checks" aria-labelledby="checks-title">
          <div className="p-wrap"><h2 id="checks-title" className="s-h2">Checks we can run for you.</h2><div className="s-features">{securityChecks.map((item) => <article key={item.title}><h3>{item.title}</h3><p>{item.body}</p></article>)}</div></div>
        </section>
      )}
      <section className="p-section s-alt" aria-labelledby="honest-title">
        <div className="p-wrap s-safe">
          <div><h2 id="honest-title" className="s-h2">{security.honest.title}</h2><Link className="p-textlink" href="/how-we-work#paperwork">Need a questionnaire answered? <Arrow /></Link></div>
          <ul className="s-plain">{security.honest.items.map((item) => <li key={item}>{item}</li>)}</ul>
          <p className="s-limits"><b>See something wrong?</b> {security.report} <a href={`mailto:${company.email}?subject=Security`}>{company.email}</a></p>
        </div>
      </section>
      <NextStep title="Ask us the hard questions." text="Send your IT person, your lawyer or your list. We answer in plain words, and we say so when the answer is no." />
    </SitePage>
  );
}
