import type { Metadata } from "next";
import { cookies } from "next/headers";
import {
  GROWTH_POINTS_EN,
  GROWTH_POINTS_ES,
  LIVE_CHECKLIST_EN,
  LIVE_CHECKLIST_ES,
  PILLARS,
  RESPONSIBILITIES,
  benchmarkRows,
  stageLabel,
  type Cell,
  type Lang,
  type OwnerFilter,
  type StageFilter,
} from "@/reports/plan-data";
import { BRIEF_COOKIE, BRIEF_PATH, codeMatches, cookieMatches } from "@/reports/brief-access";
import { unlockBrief } from "./actions";
import "../../reports/reports.css";

export const metadata: Metadata = {
  title: "Private Client Brief — Carnitas El Rincón",
  description: "Private client brief prepared by 888 Marketing for Carnitas El Rincón.",
  robots: { index: false, follow: false, nocache: true },
  alternates: { canonical: "https://www.888marketing.net/client/carnitas-el-rincon-2027" },
};

export const dynamic = "force-dynamic";

type SP = Record<string, string | string[] | undefined>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

function href(lang: Lang, stage: StageFilter, owner: OwnerFilter, keepAccess?: string) {
  const p = new URLSearchParams();
  // Visitors who arrived by the direct link and block cookies keep access while switching language or filters.
  if (keepAccess) p.set("access", keepAccess);
  if (lang === "en") p.set("lang", "en");
  if (stage !== "all") p.set("stage", stage);
  if (owner !== "all") p.set("owner", owner);
  const s = p.toString();
  return `${BRIEF_PATH}${s ? `?${s}` : ""}`;
}

function CellView({ cell }: { cell: Cell }) {
  if (typeof cell === "string") return <>{cell}</>;
  return <span className={`rp-pill ${cell.tone ?? ""}`}>{cell.text}</span>;
}

export default async function PlanMaestroPage({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  const lang: Lang = one(sp.lang) === "en" ? "en" : "es";
  const isEs = lang === "es";
  const jar = await cookies();
  const viaLink = codeMatches(one(sp.access));
  const unlocked = viaLink || cookieMatches(jar.get(BRIEF_COOKIE)?.value);
  const keepAccess = viaLink ? one(sp.access) : undefined;
  const link = (l: Lang, s: StageFilter, o: OwnerFilter) => href(l, s, o, keepAccess);

  if (!unlocked) {
    return (
      <main className="rp plan gate" lang={lang}>
        <div className="gate-card">
          <span className="pill-brand">Carnitas El Rincón × 888 Marketing</span>
          <h1>{isEs ? "Informe privado para clientes" : "Private Client Brief"}</h1>
          <p>
            {isEs
              ? "Carnitas El Rincón — este documento es privado. Ingresa el código de acceso que te compartió 888 Marketing."
              : "Carnitas El Rincón — this brief is private. Enter the access code shared with you by 888 Marketing."}
          </p>
          <form action={unlockBrief}>
            <input type="hidden" name="lang" value={lang} />
            <label className="rp-field" htmlFor="brief-code">
              {isEs ? "Código de acceso" : "Access code"}
            </label>
            <input id="brief-code" name="code" type="password" autoComplete="off" required placeholder={isEs ? "Código de acceso" : "Access code"} />
            <button type="submit">{isEs ? "Ver el plan" : "View the plan"}</button>
          </form>
          {one(sp.error) === "1" && (
            <p className="gate-err" role="alert">
              {isEs ? "Ese código no es correcto. Inténtalo de nuevo." : "That code isn't right. Please try again."}
            </p>
          )}
          <div style={{ marginTop: 18 }} className="rp-seg">
            <a href={BRIEF_PATH} aria-current={isEs ? "true" : undefined} lang="es">
              Español
            </a>
            <a href={`${BRIEF_PATH}?lang=en`} aria-current={!isEs ? "true" : undefined} lang="en">
              English
            </a>
          </div>
          <p className="gate-foot">888 Marketing</p>
        </div>
      </main>
    );
  }

  const stageRaw = one(sp.stage);
  const stage: StageFilter = stageRaw === "next" || stageRaw === "national" || stageRaw === "global" || stageRaw === "live" ? stageRaw : "all";
  const ownerRaw = one(sp.owner);
  const owner: OwnerFilter = ownerRaw === "888" || ownerRaw === "rafael" || ownerRaw === "mario" ? ownerRaw : "all";

  const pillars = stage === "all" ? PILLARS : PILLARS.filter((p) => p.stage === stage);
  const responsibilities = owner === "all" ? RESPONSIBILITIES : RESPONSIBILITIES.filter((r) => r.owner === owner);
  const growth = isEs ? GROWTH_POINTS_ES : GROWTH_POINTS_EN;
  const checklist = isEs ? LIVE_CHECKLIST_ES : LIVE_CHECKLIST_EN;
  const bench = benchmarkRows(isEs);

  const stageOptions: { value: StageFilter; label: string; count: number }[] = isEs
    ? [
        { value: "all", label: "Todos", count: PILLARS.length },
        { value: "next", label: "En curso", count: PILLARS.filter((p) => p.stage === "next").length },
        { value: "national", label: "Nacional", count: PILLARS.filter((p) => p.stage === "national").length },
        { value: "global", label: "Global", count: PILLARS.filter((p) => p.stage === "global").length },
      ]
    : [
        { value: "all", label: "All", count: PILLARS.length },
        { value: "next", label: "Next steps", count: PILLARS.filter((p) => p.stage === "next").length },
        { value: "national", label: "National", count: PILLARS.filter((p) => p.stage === "national").length },
        { value: "global", label: "Global", count: PILLARS.filter((p) => p.stage === "global").length },
      ];
  const ownerName = (o: string) => (o === "888" ? "888 Marketing" : o === "rafael" ? "Rafael" : "Mario");
  const ownerOptions: { value: OwnerFilter; label: string; count: number }[] = (["all", "888", "rafael", "mario"] as OwnerFilter[]).map((o) => ({
    value: o,
    label: o === "all" ? (isEs ? "Todo" : "All") : ownerName(o),
    count: o === "all" ? RESPONSIBILITIES.length : RESPONSIBILITIES.filter((r) => r.owner === o).length,
  }));

  const phases = isEs
    ? [
        ["Fase 1 · Hoy", "20 tiendas abiertas + próximas aperturas (CA y NV)", "Angeles OS y sitio público activos, seguridad de APIs endurecida y respaldo diario automatizado.", "Verificado", "success"],
        ["Fase 2 · 2027", "Escala a 35+ tiendas sin fricción", "Base de datos en producción con PITR, flota de iPads en Apple Business Manager + MDM y cumplimiento legal completo.", "En ejecución", "warning"],
        ["Fase 3 · Nacional", "Expansión en los 50 estados de EE. UU.", "Infraestructura multi-región, zonas horarias locales, impuestos estatales y modelo corporativo o franquicia.", "", ""],
        ["Fase 4 · Global", "Cimiento listo para abrir fuera de EE. UU.", "Arquitectura de datos preparada para nuevos idiomas, monedas, reglas fiscales y residencia de datos.", "", ""],
      ]
    : [
        ["Phase 1 · Today", "20 open stores + coming soon (CA & NV)", "Angeles OS and public site live, API security hardened, and automated daily off-site backups active.", "Verified", "success"],
        ["Phase 2 · 2027", "Frictionless scale to 35+ stores", "Dedicated production database with PITR, Apple Business Manager + MDM iPad fleet, and full legal compliance.", "Underway", "warning"],
        ["Phase 3 · National", "Expansion across all 50 U.S. states", "Multi-region edge and read replicas, local timezones, state tax/privacy rules, and corporate/franchise governance.", "", ""],
        ["Phase 4 · Global", "Foundation ready for international markets", "Data design structured for additional locales, currencies, per-country tax rules, and regional data residency.", "", ""],
      ];

  const metrics = isEs
    ? [
        ["20", "Tiendas abiertas hoy", "CA y Reno, NV (más 3 por abrir)"],
        ["35+", "Meta fin de 2027", "Crecimiento repetible en EE. UU."],
        ["50 estados", "Preparación nacional", "Multi-zona horaria, FDA y privacidad"],
        ["Global", "Base a largo plazo", "ES/EN listo para idiomas y monedas"],
      ]
    : [
        ["20", "Stores open today", "CA & Reno, NV (plus 3 coming soon)"],
        ["35+", "End-of-2027 goal", "Repeatable U.S. store launches"],
        ["50 states", "National readiness", "Multi-timezone, FDA & state privacy"],
        ["Global", "Long-term foundation", "ES/EN base ready for new markets"],
      ];

  return (
    <main className="rp plan" lang={lang}>
      <div className="rp-wrap">
        <nav className="rp-top" aria-label="Brief header">
          <span className="rp-brand">
            Carnitas El Rincón <span>×</span> 888<span>.</span> Marketing
          </span>
          <small>{isEs ? "Informe privado para clientes" : "Private client brief"}</small>
        </nav>
      </div>

      <header className="rp-hero">
        <div className="rp-wrap">
          <div className="langbar">
            <p className="rp-eyebrow" style={{ margin: 0 }}>
              {isEs ? "Preparado por Marco y 888 Marketing · 19 de diciembre de 2026" : "Prepared by Marco & 888 Marketing · December 19, 2026"}
            </p>
            <div className="rp-seg no-print" role="group" aria-label={isEs ? "Idioma" : "Language"}>
              <a href={link("es", stage, owner)} aria-current={isEs ? "true" : undefined} lang="es">
                Español
              </a>
              <a href={link("en", stage, owner)} aria-current={!isEs ? "true" : undefined} lang="en">
                English
              </a>
            </div>
          </div>
          <h1 style={{ marginTop: 26 }}>
            {isEs
              ? "Carnitas El Rincón: Plan Maestro hacia 35+ Tiendas y Escala Nacional"
              : "Carnitas El Rincón: Master Plan to 35+ Stores & National Scale"}
          </h1>
          <p className="rp-lede">
            {isEs
              ? "Preparado por Marco y 888 Marketing para Rafael y Mario — qué está listo y verificado hoy, qué sigue de inmediato y cómo construimos «El McDonald's de las carnitas» listo para todo EE. UU. y el futuro global."
              : "Prepared by Marco & 888 Marketing for Rafael and Mario — what is live and verified today, what comes next, and how we build the McDonald's of carnitas ready for national U.S. scale and future global expansion."}
          </p>
          <p className="rp-lede" style={{ marginTop: 16 }}>
            {isEs
              ? "Este documento resume en un solo lugar todo lo que ya funciona hoy, lo que estamos cerrando de inmediato y la arquitectura que lleva a Carnitas El Rincón de 22 tiendas actuales (20 abiertas más próximas aperturas) a 35+ tiendas al cierre de 2027, lista para expansión nacional en EE. UU. y diseñada desde hoy para escalar al mundo."
              : "This page brings together in one place everything verified live today, the immediate steps underway, and the architecture taking Carnitas El Rincón from 22 stores today (20 open plus coming soon) to 35+ stores by the end of 2027 — built for national U.S. expansion now with a global-ready foundation."}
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
          <blockquote className="rp-quote">
            {isEs
              ? "Construimos para las horas pico reales de un domingo en cocina, con la disciplina de McDonald's, Domino's y Pizza Hut: cero pedidos perdidos, seguridad verificada y aperturas repetibles tienda por tienda."
              : "We build for real Sunday rush hours in the kitchen with the discipline of McDonald's, Domino's, and Pizza Hut: zero lost orders, verified security, and repeatable store-by-store launches."}
            <cite>{isEs ? "Estándar de ingeniería — 888 Marketing" : "Engineering Standard — 888 Marketing"}</cite>
          </blockquote>
        </div>
      </header>

      <div className="rp-wrap">
        <section className="rp-sec">
          <h2>{isEs ? "Trayectoria de crecimiento: de 22 tiendas hoy a cadena nacional y global" : "Growth Trajectory: From 22 Stores Today to National & Global Scale"}</h2>
          <p className="rp-cap">
            {isEs
              ? "Las cifras de 2027 son metas de expansión definidas con Rafael; las 20 tiendas abiertas y próximas aperturas reflejan el estado real al 19 de diciembre de 2026."
              : "2027 figures are expansion targets set with Rafael; the 20 open stores plus coming-soon locations reflect verified status as of December 19, 2026."}
          </p>
          <div className="rp-two">
            <div className="growth" role="img" aria-label={growth.map((g) => `${g.label}: ${g.display}`).join(", ")}>
              {growth.map((g, i) => (
                <div className={`gcol${i === 3 ? " emph" : ""}`} key={g.label}>
                  <b>{g.display}</b>
                  <div className="gbar" style={{ height: `${Math.round((g.value / 35) * 220)}px` }} />
                  <small>{g.label}</small>
                </div>
              ))}
            </div>
            <div className="rp-rows">
              {phases.map(([lead, title, detail, status, tone]) => (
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
          </div>
        </section>

        <section className="rp-sec">
          <h2>{isEs ? "Lo que ya está construido, endurecido y verificado hoy" : "What Is Already Built, Hardened & Verified Live Today"}</h2>
          <p className="rp-cap">
            {isEs
              ? "Estado verificado al 19 de diciembre de 2026. Esta lista refleja únicamente controles reales ya implementados y probados."
              : "Verified status as of December 19, 2026. This checklist reflects only real controls already implemented and tested."}
          </p>
          <ul className="rp-check">
            {checklist.map((c) => (
              <li key={c.text}>
                <div>
                  {c.text}
                  <small>{c.meta}</small>
                </div>
              </li>
            ))}
          </ul>
          <div className="rp-callout" style={{ marginTop: 20 }}>
            <b>{isEs ? "Transparencia total" : "100% Honest Status"}</b>
            <p>
              {isEs
                ? "Nunca vendemos humo ni promesas vacías. Separamos con claridad lo que ya está operando hoy de los pasos inmediatos y la arquitectura de escala nacional y global."
                : "Zero inflated claims. Every item on this page clearly separates what is verified live today from immediate next steps and the national/global scale roadmap."}
            </p>
          </div>
        </section>

        <section className="rp-sec" id="pilares">
          <h2>
            {isEs
              ? "Estándar «McDonald's, Domino's y Pizza Hut»: pilares para escalar sin romperse"
              : "McDonald's, Domino's & Pizza Hut Standard: Pillars to Scale Without Breaking"}
          </h2>
          <p className="rp-cap">
            {isEs
              ? "Filtra por etapa para ver qué resolvemos ahora mismo, qué prepara la expansión nacional y qué queda diseñado para el crecimiento global."
              : "Filter by stage to see what we are closing right now, what powers national U.S. scale, and what is built in for global expansion."}
          </p>
          <div className="rp-filters no-print">
            <div className="rp-seg">
              {stageOptions.map((o) => (
                <a key={o.value} href={`${link(lang, o.value, owner)}#pilares`} aria-current={stage === o.value ? "true" : undefined}>
                  {o.label}
                  <em>{o.count}</em>
                </a>
              ))}
            </div>
          </div>
          <div className="rp-rows">
            {pillars.map((item) => {
              const st = stageLabel(item.stage, lang);
              return (
                <div className="rp-row" key={item.id}>
                  <div className="lead">{isEs ? item.areaEs : item.areaEn}</div>
                  <div>
                    <b>{isEs ? item.titleEs : item.titleEn}</b>
                    <p>{isEs ? item.detailEs : item.detailEn}</p>
                    <small>{isEs ? item.benchmarkEs : item.benchmarkEn}</small>
                  </div>
                  <div>
                    <span className={`rp-pill ${item.stage} ${st.tone ?? ""}`}>{st.label}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="rp-sec">
          <h2>{isEs ? "Comparativo frente a las grandes cadenas (McDonald's, Domino's, Pizza Hut)" : "Benchmark Against Major Chains (McDonald's, Domino's, Pizza Hut)"}</h2>
          <div className="rp-tablewrap">
            <table>
              <thead>
                <tr>
                  {(isEs
                    ? ["Capacidad clave", "Lo que ya tenemos hoy", "Nivel cadena nacional / global", "Estado"]
                    : ["Core Capability", "Verified Live Today", "National / Global Chain Target", "Status"]
                  ).map((c) => (
                    <th scope="col" key={c}>
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {bench.map((row, ri) => (
                  <tr key={ri}>
                    {row.map((cell, ci) => (
                      <td key={ci}>
                        <CellView cell={cell} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="rp-callout warn" style={{ marginTop: 20 }}>
            <b>{isEs ? "Nota legal importante" : "Important Legal Note"}</b>
            <p>
              {isEs
                ? "Antes de apuntar carnitaselrincon.com al sitio nuevo, se trasladarán Aviso de Privacidad, Términos, Declaración de Accesibilidad y mejoras WCAG 2.1 AA. Este plan es una auditoría técnica y operativa; un abogado con licencia en California dará la aprobación legal final a políticas y contratos."
                : "Before cutting over carnitaselrincon.com to the new site, Privacy Policy, Terms of Use, Accessibility Statement, and WCAG 2.1 AA fixes will be ported and upgraded. This plan is a technical and operational roadmap, not legal advice — a California-licensed attorney will provide final sign-off on binding policies and contracts."}
            </p>
          </div>
        </section>

        <section className="rp-sec" id="responsables">
          <h2>{isEs ? "Todos en la misma página: responsabilidades claras" : "Everyone on the Same Page: Clear Ownership"}</h2>
          <p className="rp-cap">
            {isEs
              ? "Cada área tiene un dueño claro para que nada se quede en el aire durante la expansión de 22 a 35+ tiendas."
              : "Every workstream has a single clear owner so nothing falls through the cracks from 22 to 35+ stores."}
          </p>
          <div className="rp-filters no-print">
            <div className="rp-seg">
              {ownerOptions.map((o) => (
                <a key={o.value} href={`${link(lang, stage, o.value)}#responsables`} aria-current={owner === o.value ? "true" : undefined}>
                  {o.label}
                  <em>{o.count}</em>
                </a>
              ))}
            </div>
          </div>
          <div className="rp-rows">
            {responsibilities.map((item) => {
              const st = stageLabel(item.stage, lang);
              return (
                <div className="rp-row" key={item.id}>
                  <div className="lead">{ownerName(item.owner)}</div>
                  <div>
                    <b>{isEs ? item.titleEs : item.titleEn}</b>
                    <p>{isEs ? item.detailEs : item.detailEn}</p>
                    <small>{isEs ? item.metaEs : item.metaEn}</small>
                  </div>
                  <div>
                    <span className={`rp-pill ${item.stage} ${st.tone ?? ""}`}>{st.label}</span>
                  </div>
                </div>
              );
            })}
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
