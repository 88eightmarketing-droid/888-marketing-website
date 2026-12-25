import Image from "next/image";
import Link from "next/link";
import { company, cta } from "@/data/company";
import { form, services, socials } from "@/data/site";
import { portfolio } from "@/data/portfolio";
import { homeProof, proof } from "@/data/proof";
import { software } from "@/data/software";
import { Arrow, SitePage } from "../Frame";
import SystemMock from "../mocks/SystemMock";
import WorkCard from "../WorkCard";
import ProjectBrief from "./ProjectBrief";
import Showreel from "./Showreel";

/**
 * The home page answers five questions and links to the rest: what 888 does,
 * what software it owns, where the proof is, what it sells, how to start.
 * Old links (#systems, #work, #services, #process, #security, #faq) still land.
 */
const before = [
  { id: "process", title: "How we work", body: "One written price before any work. Your domain and website are yours.", href: "/how-we-work", label: "Price, ownership and support" },
  { id: "security", title: "Security", body: "People see only what their role needs. Card numbers go to the payment company, not to us.", href: "/security", label: "What we do, and don’t claim" },
  { id: "faq", title: "Questions", body: "What a project costs, how long it takes, and what happens if something breaks.", href: "/faq", label: "Read the answers" },
];

export default function PremiumHome() {
  const proofWork = homeProof.map((key) => portfolio.find((project) => project.key === key)!);
  return (
    <SitePage>
      <section className="p-hero" aria-labelledby="hero-title">
        <div className="p-wrap p-hero-inner">
          <div className="p-hero-copy">
            <p className="p-kicker"><span className="p-dot" /> Software company and marketing agency</p>
            <h1 id="hero-title">We build what your business <em>runs on.</em></h1>
            <p className="p-hero-text">The website your customers see, and the software your people use after they click. One team makes both.</p>
            <div className="p-actions"><Link className="p-pill p-primary" href={cta.href}>{cta.label} <Arrow diagonal /></Link><Link className="p-textlink" href="/software">See our software <Arrow /></Link></div>
            <p className="p-hero-note">Based in {company.city}. Working with businesses anywhere.</p>
          </div>
          <div className="p-hero-art s-home-art">
            <div className="p-art-orbit" aria-hidden="true" />
            <Link className="s-home-screen" href="/software/angeles-os" aria-label="See Angeles OS, our restaurant system"><SystemMock id="kitchen" /></Link>
            <a className="p-hero-phone" href="#project-carnitas" aria-label="Explore the Carnitas El Rincón mobile experience">
              <Image src="/showcase/carnitas-phone.jpg" alt="Carnitas El Rincón mobile ordering website" width={540} height={1168} preload sizes="(max-width: 780px) 26vw, 16vw" />
            </a>
            <div className="p-art-caption"><Showreel /></div>
          </div>
        </div>
      </section>
      <section className="p-client-strip" aria-label="Selected clients"><div className="p-wrap"><p>Selected clients</p><div>{portfolio.slice(0, 6).map((piece) => <a href={piece.url} key={piece.key} target="_blank" rel="noreferrer">{piece.name}</a>)}</div></div></section>

      <section className="p-section p-systems s-tight" id="systems" aria-labelledby="systems-title">
        <div className="p-wrap">
          <div className="p-section-heading"><div><p className="p-kicker"><span className="p-dot" /> Our software</p><h2 id="systems-title">Yes, we make<br /><em>the software too.</em></h2></div><p>Four systems we designed, built and look after.</p></div>
          <ul className="s-index">
            {software.map((system) => (
              <li key={system.slug}><Link href={`/software/${system.slug}`}><span className="s-index-field">{system.field}</span><b>{system.name}</b><span className="s-index-line">{system.line}</span><span className="s-status"><i aria-hidden="true" />{system.status}</span><Arrow /></Link></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="p-section p-work s-tight" id="work" aria-labelledby="work-title">
        <div className="p-wrap">
          <div className="p-section-heading"><div><p className="p-kicker">Client work</p><h2 id="work-title">{proof.title[0]}<br />{proof.title[1]}</h2></div><p>{proof.text}</p></div>
          <div className="p-project-grid">{proofWork.map((project) => <WorkCard key={project.key} project={project} />)}</div>
          <div className="s-proof-foot"><p className="s-proof-note">{proof.promise} {proof.checked}</p><Link className="p-textlink s-more" href="/work">See all client work <Arrow /></Link></div>
        </div>
      </section>

      <section className="p-section p-services s-tight" id="services" aria-labelledby="services-title">
        <div className="p-wrap s-services">
          <div><p className="p-kicker">Services</p><h2 id="services-title">What we can<br />do for you.</h2><Link className="p-textlink s-more" href="/services">Everything included <Arrow /></Link></div>
          <ul>{services.items.map((service) => <li key={service.id}><Link href={`/services#${service.id}`}><b>{service.kicker}</b><span>{service.title}</span><Arrow /></Link></li>)}</ul>
        </div>
      </section>

      <section className="p-section s-tight" aria-labelledby="before-title">
        <div className="p-wrap">
          <h2 id="before-title" className="s-h2">Before you call.</h2>
          <div className="s-trio">{before.map((item) => <article key={item.id} id={item.id}><h3>{item.title}</h3><p>{item.body}</p><Link className="p-textlink" href={item.href}>{item.label} <Arrow /></Link></article>)}</div>
        </div>
      </section>

      <section className="p-section p-contact" id="proposal" aria-labelledby="contact-title"><span id="contact" className="p-contact-anchor" />
        <div className="p-wrap p-contact-grid">
          <div className="p-contact-copy"><p className="p-kicker"><span className="p-dot" /> Your next project</p><h2 id="contact-title">Let’s build<br /><em>what’s next.</em></h2><p>{form.text}</p><p className="s-direct"><a href={company.phoneHref}>{company.phone}</a><a href={`mailto:${company.email}`}>{company.email}</a></p><div className="p-contact-social">{socials.map((social) => <a key={social.label} href={social.href} target="_blank" rel="noreferrer">{social.label} <Arrow diagonal /></a>)}</div></div>
          <ProjectBrief />
        </div>
      </section>
    </SitePage>
  );
}
