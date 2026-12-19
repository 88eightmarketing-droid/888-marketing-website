"use client";

import { useMemo, useState } from "react";
import { CONTROLS, DOMAINS, STAGE_LABEL, type FilterStage } from "./enterprise-data";
import { Rich } from "./Rich";

export function ControlMatrix() {
  const [stage, setStage] = useState<FilterStage>("all");
  const [domain, setDomain] = useState<string>("all");
  const [q, setQ] = useState<string>("");

  const counts = useMemo(
    () => ({
      total: CONTROLS.length,
      live: CONTROLS.filter((c) => c.stage === "live").length,
      in_progress: CONTROLS.filter((c) => c.stage === "in_progress").length,
      roadmap: CONTROLS.filter((c) => c.stage === "roadmap").length,
    }),
    [],
  );

  const rows = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return CONTROLS.filter((item) => {
      if (stage !== "all" && item.stage !== stage) return false;
      if (domain !== "all" && item.domain !== domain) return false;
      if (needle && !`${item.control} ${item.domain} ${item.scope} ${item.verification}`.toLowerCase().includes(needle)) return false;
      return true;
    });
  }, [stage, domain, q]);

  const stages: { value: FilterStage; label: string; count: number }[] = [
    { value: "all", label: "All Controls", count: counts.total },
    { value: "live", label: "Verified Live", count: counts.live },
    { value: "in_progress", label: "In Progress", count: counts.in_progress },
    { value: "roadmap", label: "Enterprise Tier", count: counts.roadmap },
  ];

  return (
    <>
      <div className="rp-filters">
        <div className="rp-seg" role="group" aria-label="Filter by status">
          {stages.map((s) => (
            <button key={s.value} type="button" aria-pressed={stage === s.value} onClick={() => setStage(s.value)}>
              {s.label}
              <em>{s.count}</em>
            </button>
          ))}
        </div>
        <label className="rp-field">
          Security domain
          <select value={domain} onChange={(e) => setDomain(e.target.value)}>
            <option value="all">All security domains</option>
            {DOMAINS.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </label>
        <label className="rp-field">
          Search controls or standards
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Try RLS, PCI, NIST, iPad, lockout, or backup..." />
        </label>
      </div>
      <div className="rp-tablewrap">
        {rows.length > 0 ? (
          <table>
            <thead>
              <tr>
                <th scope="col">Control</th>
                <th scope="col">Domain</th>
                <th scope="col">Status</th>
                <th scope="col">Platform / Scope</th>
                <th scope="col">Verification &amp; Standard</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((item) => (
                <tr key={item.id}>
                  <td>{item.control}</td>
                  <td>{item.domain}</td>
                  <td>
                    <span className={`rp-pill ${item.stage}`}>{STAGE_LABEL[item.stage]}</span>
                  </td>
                  <td>{item.scope}</td>
                  <td>
                    <Rich text={item.verification} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="rp-empty">
            <b>No controls match your current filter.</b>
            <p>Clear the search term or switch back to All Controls to view the complete {counts.total}-control matrix.</p>
            <button
              type="button"
              className="rp-btn"
              onClick={() => {
                setStage("all");
                setDomain("all");
                setQ("");
              }}
            >
              Reset filters
            </button>
          </div>
        )}
      </div>
    </>
  );
}
