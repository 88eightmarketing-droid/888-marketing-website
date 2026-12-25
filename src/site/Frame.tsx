import Link from "next/link";
import type { ReactNode } from "react";
import { Mark } from "@/brand/mark";
import { company, cta, nav } from "@/data/company";
import { software } from "@/data/software";
import { socials } from "@/data/site";
import MobileMenu from "./MobileMenu";
import "./home/premium.css";
import "./site.css";

export function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span aria-hidden="true">{diagonal ? "↗" : "→"}</span>;
}

export function Brand() {
  return <Link href="/" className="p-brand s-brand" aria-label="888 Marketing, home"><Mark className="s-mark" /><span className="p-brandname">SOFTWARE<br />&amp; MARKETING</span></Link>;
}

export function SiteHeader() {
  return (
    <header className="p-header">
      <div className="p-wrap p-header-inner">
        <Brand />
        <nav className="p-nav" aria-label="Main navigation">{nav.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}</nav>
        <div className="s-header-end">
          <Link className="p-pill p-header-cta" href={cta.href}>{cta.label} <Arrow diagonal /></Link>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="s-footer">
      <div className="p-wrap s-footer-grid">
        <div className="s-footer-about">
          <Brand />
          <p>Software and marketing, built by one team in {company.city}.</p>
          <p className="s-footer-contact"><a href={company.phoneHref}>{company.phone}</a><a href={`mailto:${company.email}`}>{company.email}</a><span>{company.hours}</span></p>
        </div>
        <nav aria-label="Software"><h2>Software</h2>{software.map((s) => <Link key={s.slug} href={`/software/${s.slug}`}>{s.name}</Link>)}<Link href="/software">All software</Link></nav>
        <nav aria-label="Company"><h2>Company</h2><Link href="/about">About</Link><Link href="/how-we-work">How we work</Link><Link href="/security">Security</Link><Link href="/work">Client work</Link><Link href="/services">Services</Link></nav>
        <nav aria-label="Follow and policies"><h2>More</h2><Link href="/faq">Questions</Link><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link>{[...socials, { label: "YouTube", href: "https://www.youtube.com/@88eightmarketing" }, { label: "Threads", href: "https://www.threads.com/@88eightmarketing" }].map((s) => <a key={s.label} href={s.href} target="_blank" rel="noreferrer">{s.label}</a>)}</nav>
      </div>
      <div className="p-wrap s-footer-end"><p>© {new Date().getFullYear()} 888 Marketing</p><a href="#top">Back to top ↑</a></div>
    </footer>
  );
}

export function NextStep({ title, text, label = cta.label }: { title: string; text: string; label?: string }) {
  return (
    <section className="p-section s-next" aria-labelledby="next-title">
      <div className="p-wrap">
        <div><h2 id="next-title">{title}</h2><p>{text}</p></div>
        <div className="s-next-act"><Link className="p-pill p-primary" href={cta.href}>{label} <Arrow diagonal /></Link><a className="p-textlink" href={company.phoneHref}>Or call {company.phone}</a></div>
      </div>
    </section>
  );
}

export function SitePage({ children }: { children: ReactNode }) {
  return (
    <div className="premium" id="top">
      <a className="p-skip" href="#main">Skip to content</a>
      <SiteHeader />
      <main id="main">{children}</main>
      <SiteFooter />
    </div>
  );
}

export function PageHero({ kicker, title, text, children }: { kicker: string; title: ReactNode; text: string; children?: ReactNode }) {
  return (
    <section className="s-hero" aria-labelledby="page-title">
      <div className={`p-wrap s-hero-inner${children ? " has-art" : ""}`}>
        <div><p className="p-kicker"><span className="p-dot" /> {kicker}</p><h1 id="page-title">{title}</h1><p className="s-hero-text">{text}</p></div>
        {children && <div className="s-hero-art">{children}</div>}
      </div>
    </section>
  );
}
