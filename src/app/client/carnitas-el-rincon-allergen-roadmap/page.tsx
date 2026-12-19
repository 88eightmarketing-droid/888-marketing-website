import type { Metadata } from "next";
import { cookies } from "next/headers";
import {
  ALLERGENS,
  BASELINE_LIVE,
  LAWS,
  OWNERS,
  OWNER_LABEL,
  ROADMAP_PATH,
  STEPS,
  type Lang,
  type Owner,
} from "@/reports/allergen-roadmap-data";
import { BRIEF_COOKIE, codeMatches, cookieMatches } from "@/reports/brief-access";
import { unlockRoadmap } from "./actions";
import Checklist from "./Checklist";
import "../../reports/reports.css";

export const metadata: Metadata = {
  title: "Allergen & Nutrition Compliance Roadmap — Carnitas El Rincón",
  description: "Private allergen and nutrition compliance roadmap prepared by 888 Marketing for Carnitas El Rincón.",
  robots: { index: false, follow: false, nocache: true },
  alternates: { canonical: "https://www.888marketing.net/client/carnitas-el-rincon-allergen-roadmap" },
};

export const dynamic = "force-dynamic";

type SP = Record<string, string | string[] | undefined>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

function href(lang: Lang, keepAccess?: string) {
  const p = new URLSearchParams();
  // Visitors who arrived by the direct link and block cookies keep access while switching language.
  if (keepAccess) p.set("access", keepAccess);
  if (lang === "en") p.set("lang", "en");
  const s = p.toString();
  return `${ROADMAP_PATH}${s ? `?${s}` : ""}`;
}

const ownerClass = (o: Owner) => `rm-owner o-${o}`;

export default async function AllergenRoadmapPage({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  const lang: Lang = one(sp.lang) === "en" ? "en" : "es";
  const isEs = lang === "es";
  const jar = await cookies();
  const viaLink = codeMatches(one(sp.access));
  const unlocked = viaLink || cookieMatches(jar.get(BRIEF_COOKIE)?.value);
  const keepAccess = viaLink ? one(sp.access) : undefined;

  if (!unlocked) {
    return (
      <main className="rp plan roadmap gate" lang={lang}>
        <div className="gate-card">
          <span className="pill-brand">Carnitas El Rincón × 888 Marketing</span>
          <h1>{isEs ? "Hoja de ruta privada para clientes" : "Private Client Roadmap"}</h1>
          <p>
            {isEs
              ? "Carnitas El Rincón — este documento es privado. Ingresa el código de acceso que te compartió 888 Marketing."
              : "Carnitas El Rincón — this roadmap is private. Enter the access code shared with you by 888 Marketing."}
          </p>
          <form action={unlockRoadmap}>
            <input type="hidden" name="lang" value={lang} />
            <label className="rp-field" htmlFor="roadmap-code">
              {isEs ? "Código de acceso" : "Access code"}
            </label>
            <input id="roadmap-code" name="code" type="password" autoComplete="off" required placeholder={isEs ? "Código de acceso" : "Access code"} />
            <button type="submit">{isEs ? "Ver la hoja de ruta" : "View the roadmap"}</button>
          </form>
          {one(sp.error) === "1" && (
            <p className="gate-err" role="alert">
              {isEs ? "Ese código no es correcto. Inténtalo de nuevo." : "That code isn't right. Please try again."}
            </p>
          )}
          <div style={{ marginTop: 18 }} className="rp-seg">
            <a href={ROADMAP_PATH} aria-current={isEs ? "true" : undefined} lang="es">
              Español
            </a>
            <a href={`${ROADMAP_PATH}?lang=en`} aria-current={!isEs ? "true" : undefined} lang="en">
              English
            </a>
          </div>
          <p className="gate-foot">888 Marketing</p>
        </div>
      </main>
    );
  }

  const metrics: [string, string, string][] = isEs
    ? [
        ["Fase 1", "Base publicada hoy", "Aviso honesto en carnitaselrincon.com/nutrition"],
        ["4 de 9", "Alérgenos mencionados hoy", "A nivel de cocina, no por platillo"],
        ["0", "Calorías estimadas", "Se publicarán solo cuando estén verificadas"],
        ["35+", "Meta a finales de 2027", "Desde 22 tiendas hoy (20 abiertas + próximas)"],
      ]
    : [
        ["Phase 1", "Baseline live today", "Honest notice on carnitaselrincon.com/nutrition"],
        ["4 of 9", "Allergens named today", "At kitchen level, not per dish"],
        ["0", "Estimated calories", "Published only once verified"],
        ["35+", "End-of-2027 goal", "From 22 stores today (20 open + coming soon)"],
      ];

  const toc: [string, string, string][] = [
    ["#estado", "1 · Estado actual", "1 · Current status"],
    ["#pasos", "2 · Camino en 4 pasos", "2 · 4-step path"],
    ["#responsables", "3 · Responsables", "3 · Owners"],
    ["#lista", "4 · Lista de trabajo", "4 · Checklist"],
  ];

  const timeline: [string, string, string, string, string][] = isEs
    ? [
        ["Hoy", "Fase 1 publicada", "Aviso general de cocina compartida, sin calorías estimadas y páginas legales en ES/EN.", "Publicado", "success"],
        ["Q1 2027", "Recetas y etiquetas", "Rafa entrega recetas estandarizadas y etiquetas de proveedores; Mario confirma porciones en tienda.", "Siguiente", "warning"],
        ["Q2 2027", "Calorías y matriz de 9 alérgenos en vivo", "Análisis verificado y matriz publicadas en /nutrition, con QR, carpeta impresa y tarjeta del personal en las 22+ tiendas.", "", ""],
        ["Q3–Q4 2027", "Plantilla para tiendas nuevas", "Cada apertura nueva recibe la matriz, QR, carpeta y capacitación desde el primer día, rumbo a 35+ tiendas en todo el país.", "", ""],
      ]
    : [
        ["Today", "Phase 1 published", "General shared-kitchen notice, no estimated calories, and legal pages in ES/EN.", "Live", "success"],
        ["Q1 2027", "Recipes and labels", "Rafa provides standardized recipes and supplier labels; Mario confirms portions in store.", "Next", "warning"],
        ["Q2 2027", "Calories and 9-allergen matrix live", "Verified analysis and matrix published on /nutrition, with QR, printed binder, and staff card across all 22+ stores.", "", ""],
        ["Q3–Q4 2027", "New-store template", "Every new opening gets the matrix, QR, binder, and training from day one, on the way to 35+ stores nationwide.", "", ""],
      ];

  return (
    <main className="rp plan roadmap" lang={lang}>
      <div className="rp-wrap">
        <nav className="rp-top" aria-label={isEs ? "Encabezado" : "Header"}>
          <span className="rp-brand">
            Carnitas El Rincón <span>×</span> 888<span>.</span> Marketing
          </span>
          <small>{isEs ? "Hoja de ruta privada" : "Private client roadmap"}</small>
        </nav>
      </div>

      <header className="rp-hero">
        <div className="rp-wrap">
          <div className="langbar">
            <p className="rp-eyebrow" style={{ margin: 0 }}>
              {isEs ? "Preparado por Marco y 888 Marketing · 19 de diciembre de 2026" : "Prepared by Marco & 888 Marketing · December 19, 2026"}
            </p>
            <div className="rp-seg no-print" role="group" aria-label={isEs ? "Idioma" : "Language"}>
              <a href={href("es", keepAccess)} aria-current={isEs ? "true" : undefined} lang="es">
                Español
              </a>
              <a href={href("en", keepAccess)} aria-current={!isEs ? "true" : undefined} lang="en">
                English
              </a>
            </div>
          </div>
          <h1 style={{ marginTop: 26 }}>
            {isEs
              ? "Hoja de Ruta de Cumplimiento de Alérgenos y Nutrición"
              : "Allergen & Nutrition Compliance Roadmap"}
          </h1>
          <p className="rp-lede">
            {isEs
              ? "Preparado para Rafael y Mario — dónde estamos hoy, el camino paso a paso hacia el cumplimiento completo y quién hace cada parte, para que todos trabajemos en la misma página."
              : "Prepared for Rafael and Mario — where we stand today, the step-by-step path to full compliance, and who owns each part, so we all work from the same page."}
          </p>
          <p className="rp-lede" style={{ marginTop: 16 }}>
            {isEs
              ? "Hoy ya tenemos una base honesta y clara para nuestros clientes. El siguiente paso es convertirla en información verificada platillo por platillo, lista para crecer de 22 tiendas a 35+ tiendas a finales de 2027."
              : "Today we already have an honest, clear baseline for our guests. The next step is turning it into verified dish-by-dish information, ready to grow from 22 stores to 35+ stores by the end of 2027."}
          </p>
          <div className="rp-metrics">
            {metrics.map(([v, l, d]) => (
              <div className="rp-metric" key={l}>
                <b>{v}</b>
                <span>{l}</span>
                <small>{d}</small>
              </div>
            ))}
          </div>
          <nav className="rp-toc no-print" aria-label={isEs ? "Contenido" : "Contents"}>
            {toc.map(([id, es, en]) => (
              <a key={id} href={id}>
                {isEs ? es : en}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <div className="rp-wrap">
        <section className="rp-sec" id="estado">
          <h2>{isEs ? "1 · Estado actual de cumplimiento (Fase 1 — publicado hoy)" : "1 · Current Compliance Status (Phase 1 Baseline — Live Today)"}</h2>
          <p className="rp-cap">
            {isEs
              ? "Esto es lo que ya está publicado en carnitaselrincon.com al 19 de diciembre de 2026."
              : "This is what is already live on carnitaselrincon.com as of December 19, 2026."}
          </p>
          <ul className="rp-check">
            {BASELINE_LIVE.map((c) => (
              <li key={c.text.en}>
                <div>
                  {c.text[lang]}
                  <small>{c.meta[lang]}</small>
                </div>
              </li>
            ))}
          </ul>

          <div className="rm-two" style={{ marginTop: 24 }}>
            <div className="rp-callout">
              <b>{isEs ? "¿Cumplimos con lo mínimo?" : "Do we meet the minimum bar?"}</b>
              <p>
                {isEs
                  ? "Sí, como base honesta de Fase 1: avisamos a los clientes que la cocina es compartida, les pedimos confirmar con su tienda y no publicamos ningún número que no esté verificado. Es un buen punto de partida, y podemos hacerlo mejor."
                  : "Yes, as an honest Phase 1 baseline: we tell guests the kitchen is shared, ask them to confirm with their store, and publish no numbers that are not verified. It is a good starting point, and we can do better."}
              </p>
            </div>
            <div className="rp-callout warn">
              <b>{isEs ? "Lo que falta para el cumplimiento completo" : "What full compliance still requires"}</b>
              <p>
                {isEs
                  ? "El aviso general no es todavía un aviso por platillo. El cumplimiento completo bajo la ley de California SB 68 (ADDE Act), el etiquetado de menús de la FDA (21 CFR 101.11) y las leyes federales FALCPA / FASTER Act requiere datos verificados de las recetas, platillo por platillo."
                  : "The general notice is not yet a per-item notice. Full compliance under California SB 68 (ADDE Act), federal FDA menu labeling (21 CFR 101.11), and federal FALCPA / FASTER Act requires verified recipe data, dish by dish."}
              </p>
            </div>
          </div>

          <h3 style={{ marginTop: 36 }}>{isEs ? "Las leyes que nos aplican, en palabras simples" : "The laws that apply to us, in plain words"}</h3>
          <div className="rp-rows">
            {LAWS.map((law) => (
              <div className="rp-row rm-law" key={law.name.en}>
                <div className="lead">{law.name[lang]}</div>
                <div>
                  <b>{law.requires[lang]}</b>
                  <p>{law.scope[lang]}</p>
                  <small>{law.today[lang]}</small>
                </div>
                <div>
                  <span className={`rp-pill ${law.tone}`}>{law.statusLabel[lang]}</span>
                </div>
              </div>
            ))}
          </div>
          <p className="rp-cap" style={{ marginBottom: 12 }}>
            {isEs ? "Los 9 alérgenos principales que revisaremos en cada platillo:" : "The 9 major allergens we will check in every dish:"}
          </p>
          <ul className="rm-allergens">
            {ALLERGENS.map((a, i) => (
              <li key={a.en}>
                <em>{i + 1}</em>
                {a[lang]}
              </li>
            ))}
          </ul>
        </section>

        <section className="rp-sec" id="pasos">
          <h2>{isEs ? "2 · Camino paso a paso hacia el cumplimiento completo" : "2 · Step-by-Step Path to Full Compliance"}</h2>
          <p className="rp-cap">
            {isEs ? "Cuatro pasos claros, cada uno con su meta y sus responsables." : "Four clear steps, each with its goal and owners."}
          </p>
          <ol className="rm-steps">
            {STEPS.map((s) => (
              <li key={s.n}>
                <div className="rm-step-num" aria-hidden="true">
                  {s.n}
                </div>
                <div className="rm-step-body">
                  <div className="rm-step-head">
                    <h3>
                      {isEs ? "Paso" : "Step"} {s.n}: {s.title[lang]}
                    </h3>
                    <span className="rp-pill roadmap">{s.target[lang]}</span>
                  </div>
                  <p>{s.goal[lang]}</p>
                  <ul className="rm-bullets">
                    {s.items.map((it) => (
                      <li key={it.en}>{it[lang]}</li>
                    ))}
                  </ul>
                  <div className="rm-owners-line">
                    <span>{isEs ? "Responsables:" : "Owners:"}</span>
                    {s.owners.map((o) => (
                      <span key={o} className={ownerClass(o)}>
                        {OWNER_LABEL[o][lang]}
                      </span>
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="rp-sec" id="responsables">
          <h2>{isEs ? "3 · Responsables claros" : "3 · Clear Owners"}</h2>
          <p className="rp-cap">
            {isEs
              ? "Cada parte tiene un dueño para que nada se quede en el aire. Trabajamos juntos, pero cada quien sabe qué le toca."
              : "Each part has an owner so nothing falls through the cracks. We work together, and everyone knows their part."}
          </p>
          <div className="rm-owners">
            {OWNERS.map((o) => (
              <div className={`rm-owner-card o-${o.id}`} key={o.id}>
                <span className={ownerClass(o.id)}>{o.id === "rafa" ? "Rafa" : o.id === "mario" ? "Mario" : "888"}</span>
                <h3>{o.name[lang]}</h3>
                <p className="rm-role">{o.role[lang]}</p>
                <ul className="rm-bullets">
                  {o.duties.map((d) => (
                    <li key={d.en}>{d[lang]}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="rp-sec" id="lista">
          <h2>{isEs ? "4 · Lista de trabajo y calendario de expansión (22 → 35+ tiendas)" : "4 · Working Checklist & Expansion Timeline (22 → 35+ Stores)"}</h2>
          <p className="rp-cap">
            {isEs
              ? "Marquen las tareas conforme avancen. La lista se puede imprimir o guardar como PDF para revisarla juntos en reunión."
              : "Check off tasks as you go. The list can be printed or saved as a PDF to review together in a meeting."}
          </p>
          <div className="rp-rows rm-timeline">
            {timeline.map(([lead, title, detail, status, tone]) => (
              <div className="rp-row" key={lead}>
                <div className="lead">{lead}</div>
                <div>
                  <b>{title}</b>
                  <p>{detail}</p>
                </div>
                <div>{status ? <span className={`rp-pill ${tone}`}>{status}</span> : null}</div>
              </div>
            ))}
          </div>
          <Checklist lang={lang} />
          <div className="rp-callout warn" style={{ marginTop: 28 }}>
            <b>{isEs ? "Nota legal importante" : "Important Legal Note"}</b>
            <p>
              {isEs
                ? "Esta hoja de ruta es una guía técnica y operativa, no asesoría legal. Un abogado con licencia en California dará la aprobación final antes de publicar la información de alérgenos y calorías."
                : "This roadmap is a technical and operational guide, not legal advice. A California-licensed attorney will give final sign-off before allergen and calorie information is published."}
            </p>
          </div>
        </section>
      </div>
      <footer className="rp-foot rp-wrap">
        <span>{isEs ? "Carnitas El Rincón × 888 Marketing · Confidencial" : "Carnitas El Rincón × 888 Marketing · Confidential"}</span>
        <span>www.888marketing.net</span>
      </footer>
    </main>
  );
}
