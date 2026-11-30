import Link from "next/link";
import { Mark } from "@/brand/mark";
import { socials } from "@/data/site";
import { colophon, contact, intro, services, steps, studioCta, studioNav, work, type Project } from "@/data/studio";
import type { Clip } from "@/site/film/reels";
import LeadForm from "@/site/home/LeadForm";
import "./studio.css";

/**
 * The homepage, "the studio" (30 Nov 2026): an editorial page on a strict
 * 12-column grid. White, ink, hairlines, one red for the thing to do. The only
 * pictures are recordings of the clients' real sites, at three sizes.
 *
 * Server-rendered. The one script (bottom) lazy-loads each film as it comes
 * near, pauses it when it leaves, and reveals blocks once. Without it the page
 * is complete: posters stand in for the films.
 */
export default function Studio() {
  return (
    <div className="st">
      <Header />
      <main id="top">
        <Intro />
        <Work />
        <Services />
        <Process />
        <Contact />
      </main>
      <Footer />
      <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />
    </div>
  );
}

function Header() {
  return (
    <header className="st-head">
      <div className="st-wrap st-head-in">
        <a href="#top" className="st-logo" aria-label="888 Marketing, top of page">
          <Mark className="h-[20px] w-auto" />
        </a>
        <nav aria-label="Sections" className="st-nav">
          {studioNav.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}
        </nav>
        <a href="#contact" className="st-act">{studioCta}</a>
      </div>
    </header>
  );
}

function Intro() {
  return (
    <section className="st-wrap st-intro">
      <ul className="st-place" data-reveal>
        {intro.place.map((p) => <li key={p}>{p}</li>)}
      </ul>
      <h1 className="st-h1">
        {intro.title.map((line, i) => (
          <span key={line} className="rise" style={{ ["--i" as string]: i }}><span>{line}</span></span>
        ))}
      </h1>
      <p className="st-lede appear" style={{ ["--i" as string]: 1 }}>{intro.text}</p>
      <a href="#work" className="st-down appear" style={{ ["--i" as string]: 2 }}>See the work <span aria-hidden>↓</span></a>
    </section>
  );
}

function Work() {
  return (
    <section id="work" className="st-wrap st-work">
      <div className="st-sechead" data-reveal>
        <h2>{work.title}</h2>
        <p>{work.note}</p>
        <span className="st-count">{String(work.projects.length).padStart(2, "0")}</span>
      </div>
      {work.projects.map((p, i) => <ProjectRow key={p.reel.id} project={p} first={i === 0} />)}
    </section>
  );
}

function ProjectRow({ project, first }: { project: Project; first: boolean }) {
  const r = project.reel;
  const title = r.title.replace(/\n/g, " ");
  return (
    <article className={`st-proj st-proj-${project.placement}`}>
      <div className="st-caption" data-reveal>
        <span className="st-n">{project.n}</span>
        <h3>{r.client}</h3>
        <p className="st-title">{title}</p>
        <p className="st-credits">{r.credits.join(" · ")}</p>
        <a className="st-domain" href={r.url} target="_blank" rel="noreferrer">{r.domain} <span aria-hidden>↗</span></a>
      </div>
      {project.placement === "full" && <Film clip={r.wide} className="st-pic st-pic-full" label={`${r.client}: ${title}`} eager={first} />}
      {project.placement === "offset" && (
        <>
          <Film clip={r.tall} className="st-pic st-pic-tall" label={`${r.client} on a phone`} tall />
          <Film clip={r.wide} className="st-pic st-pic-wide" label={`${r.client}: ${title}`} />
        </>
      )}
      {project.placement === "pair" && (
        <>
          <Film clip={r.tall} className="st-pic st-pic-sq st-pic-a" label={`${r.client}: a post`} />
          {r.tall2 && <Film clip={r.tall2} className="st-pic st-pic-sq st-pic-b" label={`${r.client}: a launch post`} />}
        </>
      )}
    </article>
  );
}

/** A recording of a client site. Poster first; the script sets the source once it is near. */
function Film({ clip, className, label, tall, eager }: { clip: Clip; className: string; label: string; tall?: boolean; eager?: boolean }) {
  return (
    <figure className={className} data-reveal>
      <video
        muted
        loop
        playsInline
        preload="none"
        poster={clip.jpg}
        data-src={clip.mp4}
        data-eager={eager ? "" : undefined}
        aria-label={label}
        className={tall ? "st-tallvid" : undefined}
      />
    </figure>
  );
}

function Services() {
  return (
    <section id="services" className="st-band">
      <div className="st-wrap">
        <div className="st-sechead" data-reveal>
          <h2>{services.title}</h2>
        </div>
        <ol className="st-services">
          {services.items.map((s) => (
            <li key={s.n} data-reveal>
              <span className="st-n">{s.n}</span>
              <h3>{s.name}</h3>
              <p>{s.line}</p>
              <ul>{s.points.map((p) => <li key={p}>{p}</li>)}</ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section id="process" className="st-wrap st-process">
      <div className="st-sechead" data-reveal>
        <h2>{steps.title}</h2>
      </div>
      <ol className="st-steps">
        {steps.items.map((s, i) => (
          <li key={s.n} data-reveal style={{ ["--d" as string]: `${i * 80}ms` }}>
            <span className="st-n">{s.n}</span>
            <h3>{s.name}</h3>
            <p>{s.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="st-wrap st-contact">
      <h2 className="st-h2" data-reveal>
        {contact.title[0]}<br />{contact.title[1]}
      </h2>
      <div className="st-contact-form" data-reveal>
        <p className="st-contact-text">{contact.text}</p>
        <LeadForm id="proposal-studio" />
      </div>
      <span id="proposal" aria-hidden />
    </section>
  );
}

function Footer() {
  return (
    <footer className="st-foot">
      <div className="st-wrap st-foot-in">
        <Mark className="st-foot-mark" title="888 Marketing" />
        <div className="st-foot-col">
          {socials.map((s) => <a key={s.href} href={s.href} target="_blank" rel="noreferrer">{s.label}</a>)}
        </div>
        <div className="st-foot-col">
          <Link href="/faq">FAQ</Link>
          <a href="/privacy">Privacy</a>
          <a href="/terms">Terms</a>
        </div>
        <div className="st-foot-col st-foot-small">
          {colophon.map((c) => <p key={c}>{c}</p>)}
          <p>© {new Date().getFullYear()} 888 Marketing</p>
        </div>
      </div>
    </footer>
  );
}

/*
 * Films: a source only once a film is within a screen of view, paused once it
 * leaves, so at most two or three play at a time. Reveals: each [data-reveal]
 * gets `is-in` the first time it is seen. Reduced motion: films keep their
 * posters and nothing moves.
 */
const SCRIPT = `(function(){
var still=matchMedia("(prefers-reduced-motion: reduce)").matches;
var vids=[].slice.call(document.querySelectorAll(".st video[data-src]"));
function load(v){if(!v.src){v.src=v.dataset.src;}}
if(!still&&"IntersectionObserver" in window){
 var near=new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;if(e.isIntersecting){load(v);var p=v.play();if(p&&p.catch)p.catch(function(){});}else if(v.src){v.pause();}});},{rootMargin:"40% 0px"});
 vids.forEach(function(v){near.observe(v);});
}
var els=[].slice.call(document.querySelectorAll(".st [data-reveal]"));
if(still||!("IntersectionObserver" in window)){els.forEach(function(e){e.classList.add("is-in");});return;}
document.documentElement.classList.add("st-js");
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("is-in");io.unobserve(e.target);}});},{rootMargin:"0px 0px -8% 0px"});
els.forEach(function(e){io.observe(e);});
})();`;
