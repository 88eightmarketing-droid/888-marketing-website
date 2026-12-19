"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";
import { CHECKLIST, CHECKLIST_STORAGE_KEY, OWNER_LABEL, type Lang } from "@/reports/allergen-roadmap-data";

const ALL_IDS = CHECKLIST.flatMap((g) => g.items.map((i) => i.id));
const CHANGE_EVENT = "cer-allergen-roadmap-checklist-change";

// In-memory fallback when browser storage is unavailable (private mode).
let memoryRaw: string | null = null;

function readRaw(): string {
  try {
    return window.localStorage.getItem(CHECKLIST_STORAGE_KEY) ?? memoryRaw ?? "{}";
  } catch {
    return memoryRaw ?? "{}";
  }
}

function writeRaw(raw: string) {
  memoryRaw = raw;
  try {
    window.localStorage.setItem(CHECKLIST_STORAGE_KEY, raw);
  } catch {
    /* Storage unavailable: checks still work for this visit. */
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function subscribe(cb: () => void) {
  window.addEventListener("storage", cb);
  window.addEventListener(CHANGE_EVENT, cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener(CHANGE_EVENT, cb);
  };
}

function parse(raw: string): Record<string, boolean> {
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== "object") return {};
    const out: Record<string, boolean> = {};
    for (const id of ALL_IDS) if ((parsed as Record<string, unknown>)[id] === true) out[id] = true;
    return out;
  } catch {
    return {};
  }
}

export default function Checklist({ lang }: { lang: Lang }) {
  const isEs = lang === "es";
  const raw = useSyncExternalStore(subscribe, readRaw, () => "{}");
  const checked = useMemo(() => parse(raw), [raw]);

  const save = useCallback((next: Record<string, boolean>) => writeRaw(JSON.stringify(next)), []);
  const toggle = (id: string) => save({ ...checked, [id]: !checked[id] });
  const done = ALL_IDS.filter((id) => checked[id]).length;
  const pct = Math.round((done / ALL_IDS.length) * 100);

  const reset = () => {
    if (window.confirm(isEs ? "¿Desmarcar todas las tareas de esta lista en este dispositivo?" : "Uncheck every task on this list on this device?")) save({});
  };

  return (
    <div className="rm-checklist">
      <div className="rm-progress">
        <div className="rm-progress-head">
          <b>{isEs ? `${done} de ${ALL_IDS.length} tareas completadas` : `${done} of ${ALL_IDS.length} tasks complete`}</b>
          <span>{pct}%</span>
        </div>
        <div className="rm-track" role="progressbar" aria-valuemin={0} aria-valuemax={ALL_IDS.length} aria-valuenow={done} aria-label={isEs ? "Progreso" : "Progress"}>
          <i style={{ width: `${pct}%` }} />
        </div>
        <div className="rm-actions no-print">
          <button type="button" className="rp-btn rm-primary" onClick={() => window.print()}>
            {isEs ? "Imprimir / Guardar PDF" : "Print / Save PDF"}
          </button>
          <button type="button" className="rp-btn" onClick={reset} disabled={done === 0}>
            {isEs ? "Reiniciar lista" : "Reset list"}
          </button>
        </div>
        <p className="rm-note no-print">
          {isEs
            ? "Las marcas se guardan en este navegador y dispositivo. Para compartir el avance con todos, imprime o guarda en PDF."
            : "Checks are saved in this browser and device. To share progress with everyone, print or save as PDF."}
        </p>
      </div>

      {CHECKLIST.map((g) => {
        const gDone = g.items.filter((i) => checked[i.id]).length;
        return (
          <div className="rm-group" key={g.id}>
            <div className="rm-group-head">
              <h3>{g.title[lang]}</h3>
              <span className="rp-pill roadmap">{g.when[lang]}</span>
              <small>
                {gDone}/{g.items.length}
              </small>
            </div>
            <ul className="rm-items">
              {g.items.map((item) => (
                <li key={item.id} className={checked[item.id] ? "done" : ""}>
                  <label>
                    <input type="checkbox" checked={!!checked[item.id]} onChange={() => toggle(item.id)} />
                    <span className="rm-box" aria-hidden="true" />
                    <span className="rm-text">{item.text[lang]}</span>
                  </label>
                  <span className={`rm-owner o-${item.owner}`}>{OWNER_LABEL[item.owner][lang]}</span>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
