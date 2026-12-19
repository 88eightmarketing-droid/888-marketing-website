import Image from "next/image";
import { faq, form, process, promises, services, socials, systems } from "@/data/site";
import { additionalWork, portfolio, systemCases } from "@/data/portfolio";
import ProjectBrief from "./ProjectBrief";
import "./premium.css";

const serviceImages = ["/showcase/plumbingart-desktop.jpg", "/brand/local-search-phone.jpg", "/made/pa-insta.webp", "/made/plumbingart-brand.jpg"];

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span aria-hidden="true">{diagonal ? "↗" : "→"}</span>;
}

function Brand() {
  return <a href="#top" className="p-brand" aria-label="888 Marketing, home"><span className="p-logo">888<span>.</span></span><span className="p-brandname">MARKETING<br />DESIGN STUDIO</span></a>;
}

export default function PremiumHome() {
  return (
    <div className="premium" id="top">
      <a className="p-skip" href="#main">Skip to content</a>
      <header className="p-header">
        <div className="p-wrap p-header-inner">
          <Brand />
          <nav className="p-nav" aria-label="Main navigation">
            <a href="#work">Work</a><a href="#systems">Systems</a><a href="#services">Services</a><a href="#process">Process</a>
          </nav>
          <a className="p-pill p-header-cta" href="#proposal">Start a project <Arrow diagonal /></a>
        </div>
        <nav className="p-mobile-nav" aria-label="Mobile navigation"><a href="#work">Work</a><a href="#systems">Systems</a><a href="#services">Services</a><a href="#process">Process</a></nav>
      </header>
      <main id="main">
        <section className="p-hero" aria-labelledby="hero-title">
          <div className="p-wrap p-hero-inner">
            <div className="p-hero-copy">
              <p className="p-kicker"><span className="p-dot" /> Independent creative &amp; technology studio</p>
              <h1 id="hero-title">Brand. Digital.<br /><em>Engineering.</em></h1>
              <p className="p-hero-text">Distinctive digital experiences and custom software engineered around the way your business operates.</p>
              <div className="p-actions"><a className="p-pill p-primary" href="#proposal">Get a free proposal <Arrow diagonal /></a><a className="p-textlink" href="#work">Explore our work <Arrow /></a></div>
              <p className="p-hero-note">Independent studio · Bay Area, California</p>
            </div>
            <div className="p-hero-art">
              <div className="p-art-orbit" aria-hidden="true" />
              <a className="p-hero-screen" href="#project-carnitas" aria-label="Explore the Carnitas El Rincón project">
                <div className="p-window-bar"><span /><span /><span /><small>carnitaselrincon.com</small></div>
                <div className="p-screen-image p-rincon-visual">
                  <div className="p-rincon-brand"><Image src="/showcase/carnitas-logo.webp" alt="Carnitas El Rincón logo" width={460} height={513} sizes="(max-width: 780px) 24vw, 16vw" /></div>
                  <Image className="p-rincon-food" src="/showcase/carnitas-hero.webp" alt="Signature carnitas taco" width={1172} height={900} preload sizes="(max-width: 780px) 52vw, 33vw" />
                </div>
              </a>
              <a className="p-hero-phone" href="#project-frenemies" aria-label="Explore the Frenemies project">
                <Image src="/showcase/frenemies-phone.jpg" alt="Frenemies mobile website" width={540} height={1168} sizes="(max-width: 780px) 26vw, 16vw" />
              </a>
              <div className="p-art-caption"><span className="p-dot" /> Selected digital experiences</div>
            </div>
          </div>
          <div className="p-wrap p-hero-foot"><span>Strategy / Design / Technology</span><a href="#work">Scroll to explore <span aria-hidden="true">↓</span></a></div>
        </section>
        <section className="p-client-strip" aria-label="Selected clients"><div className="p-wrap"><p>Selected clients</p><div>{portfolio.slice(0, 6).map(piece => <a href={piece.url} key={piece.key} target="_blank" rel="noreferrer">{piece.name}</a>)}</div></div></section>

        <section className="p-section p-work" id="work">
          <div className="p-wrap">
            <div className="p-section-heading"><div><p className="p-kicker">Selected work</p><h2>Work with<br />a point of view.</h2></div><p>Websites, commerce and digital experiences across industries. Explore the projects on their own domains.</p></div>
            <div className="p-project-grid">
              {portfolio.map((piece) => (
                <article className="p-project" key={piece.key} id={`project-${piece.key}`}>
                  <a className={`p-project-image p-project-${piece.type}`} style={{ backgroundColor: piece.color }} href={piece.url} target="_blank" rel="noreferrer" aria-label={`Visit ${piece.name} website`}>
                    {piece.type === "carnitas" ? (
                      <div className="p-rincon-visual p-rincon-card">
                        <div className="p-rincon-brand"><Image src="/showcase/carnitas-logo.webp" alt="Carnitas El Rincón logo" width={460} height={513} sizes="(max-width: 780px) 28vw, 16vw" /></div>
                        <Image className="p-rincon-food" src={piece.image} width={1172} height={900} alt={piece.alt} sizes="(max-width: 780px) 55vw, 31vw" />
                      </div>
                    ) : piece.type === "artwork" ? (
                      <Image className="p-project-artwork-img" src={piece.image} fill alt={piece.alt} sizes="(max-width: 780px) 90vw, 45vw" />
                    ) : (
                      <div className="p-project-browser"><div className="p-project-domain">{new URL(piece.url).hostname.replace(/^www\./, "")}</div><Image src={piece.image} width={1280} height={800} alt={piece.alt} sizes="(max-width: 780px) 75vw, 37vw" /></div>
                    )}
                    <span className="p-project-arrow"><Arrow diagonal /></span>
                  </a>
                  <div className="p-project-meta"><div><h3>{piece.name}</h3><p>{piece.kind}</p></div><a href={piece.url} target="_blank" rel="noreferrer" aria-label={`Visit ${piece.name} website`}>Visit site <Arrow diagonal /></a></div>
                </article>
              ))}
            </div>
            <aside className="p-more-work" aria-label="Additional work"><h3>More client work.</h3><div>{additionalWork.map(({ name, url }) => <a key={url} href={url} target="_blank" rel="noreferrer">{name} <Arrow diagonal /></a>)}</div></aside>
            <div className="p-reel"><div><p className="p-kicker">Brand in motion</p><h3>Made to move.</h3><p>Plumbing Art — an identity built across every touchpoint.</p></div><video controls playsInline preload="none" poster="/made/plumbingart-brand.jpg" aria-label="Plumbing Art brand identity showcase"><source src="/made/plumbingart-brand.mp4" type="video/mp4" /><p>Your browser cannot play this video.</p></video></div>
          </div>
        </section>

        <section className="p-section p-systems" id="systems">
          <div className="p-wrap">
            <div className="p-section-heading"><div><p className="p-kicker"><span className="p-dot" /> Business technology</p><h2>Software that runs<br /><em>the business.</em></h2></div><p>Purpose-built platforms that connect customer experience, operations and the people doing the work.</p></div>
            <div className="p-case-grid" aria-label="Featured systems built by 888 Marketing">
              {systemCases.map((project) => <article className="p-case" key={project.name}>
                <p className="p-case-industry">{project.industry}</p>
                <h3>{project.name}</h3>
                <p className="p-case-description">{project.description}</p>
                <ol className="p-case-workflow" aria-label={`${project.name} workflow`}>{project.workflow.map((step) => <li key={step}>{step}</li>)}</ol>
                <a className="p-case-link" href={project.url} {...(project.url.startsWith("https://") ? { target: "_blank", rel: "noreferrer" } : {})}>{project.link} <Arrow diagonal={project.url.startsWith("https://")} /></a>
              </article>)}
            </div>
            <h3 className="p-capability-title">What we engineer</h3>
            <div className="p-systems-grid">
              {systems.items.map((item) => <article key={item.title}><div><h3>{item.title}</h3><p>{item.body}</p></div><span className="p-system-arrow" aria-hidden="true">↗</span></article>)}
            </div>
            <a href="#proposal" className="p-pill p-primary">Discuss your system <Arrow diagonal /></a>
          </div>
        </section>

        <section className="p-section p-services" id="services">
          <div className="p-wrap">
            <div className="p-section-heading"><div><p className="p-kicker">What we do</p><h2>One creative partner.<br />More possibilities.</h2></div><p>Design, visibility, and content working together—not disconnected services.</p></div>
            <div className="p-service-grid">
              {services.items.map((service, i) => <article className="p-service" key={service.id}><div className="p-service-image"><Image src={serviceImages[i]} alt={i === 0 ? "Custom Plumbing Art website" : i === 1 ? "A hand selecting a location marker on a smartphone map" : i === 2 ? "Social content created for Plumbing Art" : "Plumbing Art brand identity"} fill sizes="(max-width: 600px) 90vw, (max-width: 1000px) 45vw, 25vw" /></div><div className="p-service-copy"><p className="p-kicker">{service.kicker}</p><h3>{service.title}</h3><p>{service.body}</p><ul>{service.points.map(point => <li key={point}>{point}</li>)}</ul></div></article>)}
            </div>
          </div>
        </section>

        <section className="p-section p-process" id="process">
          <div className="p-wrap">
            <div className="p-section-heading"><div><p className="p-kicker">How we work</p><h2>Clarity at every step.</h2></div><p>One proposal. One team. A site, brand, or system that belongs to you.</p></div>
            <div className="p-process-grid">{process.steps.map(step => <article key={step.n}><span>{step.n}</span><h3>{step.title}</h3><p>{step.body}</p></article>)}</div>
            <div className="p-promises">{promises.items.map(promise => <article key={promise.title}><span aria-hidden="true">✓</span><div><h3>{promise.title}</h3><p>{promise.body}</p></div></article>)}</div>
          </div>
        </section>

        <section className="p-section p-faq" id="faq">
          <div className="p-wrap p-faq-grid">
            <div><p className="p-kicker">Good to know</p><h2>Before we<br />get started.</h2><a className="p-textlink" href="#proposal">Ask about your project <Arrow /></a></div>
            <div>{faq.items.filter(item => item.q !== "Who made the pictures on this page?").map(item => <details key={item.q}><summary>{item.q}<span aria-hidden="true">+</span></summary><p>{item.a}</p></details>)}</div>
          </div>
        </section>

        <section className="p-section p-contact" id="proposal"><span id="contact" className="p-contact-anchor" />
          <div className="p-wrap p-contact-grid">
            <div className="p-contact-copy"><p className="p-kicker"><span className="p-dot" /> Your next project</p><h2>Let’s build<br /><em>what’s next.</em></h2><p>{form.text}</p><div className="p-contact-social">{socials.map(social => <a key={social.label} href={social.href} target="_blank" rel="noreferrer">{social.label} <Arrow diagonal /></a>)}</div></div>
            <ProjectBrief />
          </div>
        </section>
      </main>
      <footer className="p-footer"><div className="p-wrap"><Brand /><p>© {new Date().getFullYear()} 888 Marketing · Bay Area, California</p><div><a href="#top">Back to top ↑</a><a href="/faq">FAQ</a><a href="/privacy">Privacy</a><a href="/terms">Terms</a><a href="https://www.youtube.com/@88eightmarketing" target="_blank" rel="noreferrer">YouTube</a><a href="https://www.threads.com/@88eightmarketing" target="_blank" rel="noreferrer">Threads</a></div></div></footer>
    </div>
  );
}
