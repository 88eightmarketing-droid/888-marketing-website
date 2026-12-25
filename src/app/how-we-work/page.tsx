import type { Metadata } from "next";
import { howWeWork } from "@/data/company";
import { process, promises } from "@/data/site";
import { NextStep, PageHero, SitePage } from "@/site/Frame";

export const metadata: Metadata = {
  title: "How we work",
  description: "How a project with 888 runs: four steps, one written price, what you own, support hours, accessibility and vendor paperwork.",
  alternates: { canonical: "/how-we-work" },
  openGraph: { title: "How we work · 888 Marketing", url: "/how-we-work" },
};

export default function HowWeWorkPage() {
  return (
    <SitePage>
      <PageHero kicker="How we work" title={<>No surprises,<br /><em>in writing.</em></>} text={howWeWork.text} />
      <section className="p-section" aria-labelledby="steps-title">
        <div className="p-wrap"><h2 id="steps-title" className="s-h2">Four steps.</h2><ol className="s-flow">{process.steps.map((step) => <li key={step.n}><h3>{step.title}</h3><p>{step.body}</p></li>)}</ol></div>
      </section>
      <section className="p-section p-process s-promises" aria-labelledby="promises-title">
        <div className="p-wrap"><h2 id="promises-title" className="s-h2">What you get in writing.</h2><div className="p-promises">{promises.items.map((promise) => <article key={promise.title}><span aria-hidden="true">✓</span><div><h3>{promise.title}</h3><p>{promise.body}</p></div></article>)}</div></div>
      </section>
      <section className="p-section s-alt" aria-labelledby="answers-title">
        <div className="p-wrap"><h2 id="answers-title" className="s-h2">Before you sign.</h2><div className="s-answers">{howWeWork.answers.map((item) => <article key={item.id} id={item.id}><h3>{item.title}</h3><p>{item.body}</p></article>)}</div></div>
      </section>
      <NextStep title="Start with a conversation." text="Tell us what you want to change. You get a plan and one price, in writing." />
    </SitePage>
  );
}
