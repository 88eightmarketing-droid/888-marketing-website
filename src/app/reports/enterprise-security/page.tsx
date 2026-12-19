import Link from "next/link";
import type { Metadata } from "next";
import {
  ACTIVE_AND_ROADMAP_ROWS,
  ANGELES_OS_TESTS,
  ARCHITECTURE_NODES,
  CONTROLS,
  DOMAINS,
  FAILURE_SCENARIOS,
  QSR_BENCHMARK_ROWS,
  REFERENCE_LINKS,
  STUDIO_8_TESTS,
  TOC_ITEMS,
  TOTAL_TESTS,
  VERIFIED_CHECKLIST,
} from "@/reports/enterprise-data";
import { ControlMatrix } from "@/reports/ControlMatrix";
import { ReportFooter, Rich } from "@/reports/Rich";
import "../reports.css";

export const metadata: Metadata = {
  title: "Enterprise Security, Reliability & QSR Readiness Report",
  description:
    "888 Marketing: verified production security posture, active hardening work, and enterprise QSR roadmap benchmarked against PCI-DSS v4.0.1, NIST SP 800-63B-4, and SOC 2 Type II.",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://www.888marketing.net/reports/enterprise-security" },
};

export default function EnterpriseSecurityReport() {
  const live = CONTROLS.filter((c) => c.stage === "live").length;
  const inProgress = CONTROLS.filter((c) => c.stage === "in_progress").length;
  const roadmap = CONTROLS.filter((c) => c.stage === "roadmap").length;
  const maxDomain = Math.max(...DOMAINS.map((d) => CONTROLS.filter((c) => c.domain === d).length));

  return (
    <main className="rp">
      <div className="rp-wrap">
        <nav className="rp-top" aria-label="Report header">
          <Link href="/" className="rp-brand">
            888<span>.</span> Marketing
          </Link>
          <small>Confidential client report</small>
        </nav>
      </div>

      <header className="rp-hero">
        <div className="rp-wrap">
          <p className="rp-eyebrow">888 Marketing · Security &amp; Reliability · December 19, 2026</p>
          <h1>Enterprise Security, Reliability &amp; QSR Readiness Report</h1>
          <p className="rp-lede">
            Verified production security posture, active hardening work, and enterprise QSR roadmap benchmarked against
            McDonald&apos;s, Taco Bell (Yum! Brands), PCI-DSS v4.0.1, NIST SP 800-63B-4, and SOC 2 Type II — prepared as of Dec 19, 2026.
          </p>
          <div className="rp-metrics">
            <div className="rp-metric ok">
              <b>
                {live} / {CONTROLS.length}
              </b>
              <span>Verified Live Controls</span>
              <small>Enforced in production today</small>
            </div>
            <div className="rp-metric">
              <b>{inProgress}</b>
              <span>Active Hardening PRs</span>
              <small>API lockdown, cron &amp; login UX</small>
            </div>
            <div className="rp-metric ok">
              <b>{TOTAL_TESTS.toLocaleString("en-US")}</b>
              <span>Automated QC Tests</span>
              <small>
                {STUDIO_8_TESTS.toLocaleString("en-US")} Studio 8 · {ANGELES_OS_TESTS} Angeles OS
              </small>
            </div>
            <div className="rp-metric">
              <b>{roadmap}</b>
              <span>Enterprise QSR Tier</span>
              <small>MFA, MDM, PCI/SOC 2 &amp; drills</small>
            </div>
          </div>
          <nav className="rp-toc no-print" aria-label="Jump to section">
            {TOC_ITEMS.map((t) => (
              <a key={t.id} href={`#${t.id}`}>
                {t.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <div className="rp-wrap">
        <section className="rp-sec" id="overview">
          <h2>Executive Posture</h2>
          <p className="rp-cap">
            888 Marketing engineers restaurant operating platforms with transparent, verifiable defense-in-depth — separating
            what is verified live in production today across Studio 8 and Angeles OS from active hardening pull requests and our
            multi-unit Enterprise QSR tier.
          </p>
        </section>

        <section className="rp-sec" id="coverage">
          <h2>Security Coverage by Domain</h2>
          <p className="rp-cap">
            Control distribution across six core enterprise QSR security and reliability domains (status as of Dec 19, 2026).
          </p>
          <div className="rp-legend">
            <span>
              <i className="s-live" />
              Verified Live
            </span>
            <span>
              <i className="s-prog" />
              In Progress
            </span>
            <span>
              <i className="s-tier" />
              Enterprise Tier
            </span>
          </div>
          <div className="rp-bars">
            {DOMAINS.map((domain) => {
              const items = CONTROLS.filter((c) => c.domain === domain);
              const l = items.filter((c) => c.stage === "live").length;
              const p = items.filter((c) => c.stage === "in_progress").length;
              const r = items.filter((c) => c.stage === "roadmap").length;
              const unit = 100 / maxDomain;
              return (
                <div className="rp-bar" key={domain}>
                  <span>{domain}</span>
                  <div className="rp-track" aria-hidden="true">
                    <i className="s-live" style={{ width: `${l * unit}%` }} />
                    <i className="s-prog" style={{ width: `${p * unit}%` }} />
                    <i className="s-tier" style={{ width: `${r * unit}%` }} />
                  </div>
                  <small>
                    {l} live · {p} active · {r} tier
                  </small>
                </div>
              );
            })}
          </div>
          <p className="rp-cap">
            Core transport, database isolation, RBAC guards, automated QC, encrypted daily backups, and store-floor offline
            queueing are live in production today; active PRs close remaining legacy API and login UX gaps while the Enterprise
            QSR tier adds chain-scale compliance and fleet MDM.
          </p>
        </section>

        <section className="rp-sec" id="controls">
          <h2>Control Matrix</h2>
          <p className="rp-cap">Filter by deployment stage, security domain, or standard during client security reviews.</p>
          <ControlMatrix />
        </section>

        <section className="rp-sec" id="architecture">
          <h2>Defense-in-Depth Architecture</h2>
          <p className="rp-cap">
            Every request passes through encrypted edge transport, session and RBAC guards, strict input validation, and
            database-enforced Row-Level Security.
          </p>
          <ol className="rp-flow">
            {ARCHITECTURE_NODES.map((n) => (
              <li key={n.id}>
                <b>{n.label}</b>
                <small>{n.detail}</small>
              </li>
            ))}
          </ol>
          <div className="rp-callout">
            <b>Zero Cardholder Data on Application Servers (PCI-DSS v4.0.1 Scope Minimization)</b>
            <p>
              Payment card numbers (PAN) never touch 888 Marketing application servers or PostgreSQL databases. Card entry and
              terminal processing are isolated to PCI-validated hosted and tokenized processors (Stripe and Square), minimizing
              merchant audit scope under SAQ A and P2PE.
            </p>
          </div>
        </section>

        <section className="rp-sec" id="qsr-benchmarks">
          <h2>Enterprise QSR Benchmark Comparison</h2>
          <p className="rp-cap">
            How 888 Marketing aligns with the security and resiliency standards operated by major chains such as McDonald&apos;s and
            Taco Bell (Yum! Brands).
          </p>
          <div className="rp-tablewrap">
            <table>
              <thead>
                <tr>
                  <th scope="col">Security &amp; Reliability Standard</th>
                  <th scope="col">What Major QSR Chains Mandate</th>
                  <th scope="col">888 Marketing — Verified Today</th>
                  <th scope="col">888 Marketing — Enterprise QSR Tier</th>
                </tr>
              </thead>
              <tbody>
                {QSR_BENCHMARK_ROWS.map((row) => (
                  <tr key={row[0]}>
                    {row.map((cell, i) => (
                      <td key={i}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="rp-sec" id="redundancy">
          <h2>Redundancy, Offline Resilience &amp; Release QC</h2>
          <p className="rp-cap">
            Verified production safeguards as of Dec 19, 2026 alongside the real-world failure scenarios engineered into our platform.
          </p>
          <div className="rp-two">
            <div>
              <h3>Verified Production Controls (as of Dec 19, 2026)</h3>
              <ul className="rp-check">
                {VERIFIED_CHECKLIST.map((c) => (
                  <li key={c.text}>
                    <div>
                      {c.text}
                      <small>{c.meta}</small>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Failure Scenarios &amp; Built-In Continuity</h3>
              <ol className="rp-steps">
                {FAILURE_SCENARIOS.map((s) => (
                  <li key={s.title}>
                    <div>
                      <b>{s.title}</b>
                      <p>{s.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className="rp-sec" id="rollout">
          <h2>Active Hardening &amp; Enterprise Rollout</h2>
          <p className="rp-cap">
            Current pull requests closing immediate hardening items and the three-phase rollout for multi-unit chain onboarding.
          </p>
          <div className="rp-rows">
            {ACTIVE_AND_ROADMAP_ROWS.map((r) => (
              <div className="rp-row" key={r.lead}>
                <div className="lead">{r.lead}</div>
                <div>
                  <b>{r.title}</b>
                  <p>
                    <Rich text={r.detail} />
                  </p>
                  <small>{r.meta}</small>
                </div>
                <div>
                  <span className={`rp-pill ${r.status.label === "In Progress" ? "in_progress" : "roadmap"}`}>{r.status.label}</span>
                </div>
              </div>
            ))}
          </div>
          <h3>References</h3>
          <div className="rp-links">
            {REFERENCE_LINKS.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">
                <b>{l.title}</b>
                <small>
                  {l.site}
                  {l.date ? ` · ${l.date}` : ""}
                </small>
              </a>
            ))}
          </div>
          <p className="rp-cap" style={{ marginTop: 28, fontSize: 13 }}>
            Sources: Studio 8 &amp; Angeles OS production code &amp; QC suites (Dec 19, 2026) · PCI Security Standards Council
            (PCI-DSS v4.0.1) · NIST SP 800-63B-4 (Aug 2025) · Apple Business Manager / MDM Documentation
          </p>
        </section>
      </div>
      <ReportFooter note="Prepared by 888 Marketing · December 19, 2026" />
    </main>
  );
}
