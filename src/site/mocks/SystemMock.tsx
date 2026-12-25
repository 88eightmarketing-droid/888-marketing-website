import type { ReactNode } from "react";
import type { MockId } from "@/data/software";
import "./mocks.css";

/**
 * Drawn examples of each system. Every name, time and number is made up and
 * each one says so. Never replace these with a client's real screen without
 * that client's written yes.
 */
function Frame({ label, title, children }: { label: string; title: string; children: ReactNode }) {
  return (
    <figure className="m-figure" role="img" aria-label={label}>
      <div className="m-window" aria-hidden="true">
        <div className="m-bar"><b>{title}</b><small>Example</small></div>
        {children}
      </div>
      <figcaption className="m-note" aria-hidden="true">Example screen. Sample data.</figcaption>
    </figure>
  );
}

type Ticket = { n: string; who: string; when: string; lines: string[]; fresh?: boolean };
const tickets: { lane: string; items: Ticket[] }[] = [
  { lane: "New", items: [{ n: "1042", who: "Ana", when: "12:20", lines: ["2 Taco plates", "1 Agua fresca"], fresh: true }] },
  { lane: "Cooking", items: [{ n: "1040", who: "Luis", when: "12:10", lines: ["1 Family tray", "No onion"] }, { n: "1041", who: "Counter", when: "12:12", lines: ["3 Burritos"] }] },
  { lane: "Ready", items: [{ n: "1039", who: "Kim", when: "12:05", lines: ["1 Catering tray"] }] },
];

function Kitchen() {
  return (
    <Frame label="Example kitchen screen: a new order arrives, two are cooking and one is ready" title="Kitchen">
      <div className="m-lanes">
        {tickets.map((lane) => (
          <div className="m-lane" key={lane.lane}>
            <p>{lane.lane}<span>{lane.items.length}</span></p>
            {lane.items.map((t) => (
              <div className={`m-ticket${t.fresh ? " is-fresh" : ""}`} key={t.n}>
                <div><b>#{t.n}</b><time>{t.when}</time></div>
                <strong>{t.who}</strong>
                {t.lines.map((line) => <span key={line}>{line}</span>)}
              </div>
            ))}
          </div>
        ))}
      </div>
    </Frame>
  );
}

const jobs = [
  { t: "Move-out clean", a: "Maple Street", s: "Crew on site", k: "now" },
  { t: "Paint two rooms", a: "Oak Avenue", s: "Quote approved", k: "ok" },
  { t: "Showing", a: "Cedar Court", s: "Today, 3:30 PM", k: "next" },
  { t: "Gutter repair", a: "Pine Drive", s: "Invoice paid", k: "ok" },
];

function Jobs() {
  return (
    <Frame label="Example job board: four property jobs, each with its next step" title="Today’s jobs">
      <ol className="m-track"><li className="is-done">Request</li><li className="is-done">Quote</li><li className="is-now">Work</li><li>Report</li><li>Paid</li></ol>
      <div className="m-rows">
        {jobs.map((j) => <div key={j.t}><span><b>{j.t}</b><small>{j.a}</small></span><em className={`is-${j.k}`}>{j.s}</em></div>)}
      </div>
    </Frame>
  );
}

const family = [
  { n: "Mom", s: "Safe", t: "2 min ago", k: "ok" },
  { n: "Diego", s: "Safe", t: "5 min ago", k: "ok" },
  { n: "Grandpa", s: "Needs help", t: "1 min ago", k: "help" },
  { n: "Sofia", s: "No news yet", t: "Last seen 40 min ago", k: "wait" },
];

function Family() {
  return (
    <figure className="m-figure" role="img" aria-label="Example family screen: two people safe, one needs help, one has not answered">
      <div className="m-phone" aria-hidden="true">
        <div className="m-bar"><b>My family</b><small>Example</small></div>
        <div className="m-people">
          {family.map((p) => <div key={p.n} className={`is-${p.k}`}><i /><span><b>{p.n}</b><small>{p.t}</small></span><em>{p.s}</em></div>)}
        </div>
        <div className="m-safe">I’m safe</div>
        <div className="m-chips"><span>Map</span><span>Plan</span><span>Medical card</span></div>
      </div>
      <figcaption className="m-note" aria-hidden="true">Example screen. Sample data.</figcaption>
    </figure>
  );
}

const steps = ["Lead", "Research", "Proposal", "Signed", "Build", "Launch", "Care"];

function Studio() {
  return (
    <Frame label="Example client record: seven steps from lead to care, with the next step and recent activity" title="Harbor Bakery">
      <ol className="m-seven">{steps.map((s, i) => <li key={s} className={i < 3 ? "is-done" : i === 3 ? "is-now" : ""}><i>{i + 1}</i>{s}</li>)}</ol>
      <div className="m-split">
        <div className="m-next"><small>Next step</small><b>Agreement is out for signature</b><span>Owner: Design</span></div>
        <div className="m-feed">
          <span><b>Proposal opened</b><small>10:14</small></span>
          <span><b>Agreement sent</b><small>10:40</small></span>
          <span><b>Domain checked</b><small>Yesterday</small></span>
        </div>
      </div>
    </Frame>
  );
}

export default function SystemMock({ id }: { id: MockId }) {
  if (id === "kitchen") return <Kitchen />;
  if (id === "jobs") return <Jobs />;
  if (id === "family") return <Family />;
  return <Studio />;
}
