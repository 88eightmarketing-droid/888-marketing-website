"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { company, cta } from "@/data/company";
import { form } from "@/data/site";
import { suggestEmail } from "@/lib/email-hint";

const DRAFT_KEY = "888-project-draft";
const DRAFT_DAYS = 7;
const NEEDS = [...form.needs, "Business software / automation"];
const EMPTY = { business: "", name: "", phone: "", email: "", need: NEEDS[0], notes: "" };
type Draft = typeof EMPTY;
type Field = "business" | "name" | "email";

function newId() {
  return typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : "";
}

export default function ProjectBrief() {
  const [draft, setDraft] = useState<Draft>(EMPTY);
  const [restored, setRestored] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const [error, setError] = useState("");
  const [missing, setMissing] = useState<Partial<Record<Field, string>>>({});
  const [checkEmail, setCheckEmail] = useState(false);
  const busy = useRef(false);
  const ready = useRef(false);
  /** One id per request, so trying again after a dropped connection never sends it twice. */
  const requestId = useRef("");
  const done = useRef<HTMLDivElement>(null);

  // Bring back what was typed if the tab closed or the page reloaded.
  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const saved = JSON.parse(localStorage.getItem(DRAFT_KEY) ?? "null");
        if (saved?.draft && Date.now() - saved.at < DRAFT_DAYS * 86_400_000) {
          const next = { ...EMPTY };
          for (const key of Object.keys(EMPTY) as (keyof Draft)[]) if (typeof saved.draft[key] === "string") next[key] = saved.draft[key];
          if (!NEEDS.includes(next.need)) next.need = NEEDS[0];
          requestId.current = typeof saved.id === "string" ? saved.id : "";
          setDraft(next);
          setRestored(true);
        }
      } catch { /* private mode or a damaged draft: start clean */ }
      ready.current = true;
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!ready.current || status === "sent") return;
    try {
      if (draft.business || draft.name || draft.phone || draft.email || draft.notes) localStorage.setItem(DRAFT_KEY, JSON.stringify({ at: Date.now(), id: requestId.current, draft }));
      else localStorage.removeItem(DRAFT_KEY);
    } catch { /* storage unavailable: the form still works */ }
  }, [draft, status]);

  // The form is taller than the thank-you, so bring the thank-you back into view after the page shrinks.
  useEffect(() => {
    if (status !== "sent") return;
    done.current?.focus({ preventScroll: true });
    done.current?.scrollIntoView({ block: "center" });
  }, [status]);

  function set(key: keyof Draft, value: string) {
    // Changed words make a new request.
    if (status !== "sending") requestId.current = "";
    setDraft((current) => ({ ...current, [key]: value }));
    if (key in missing) setMissing((current) => ({ ...current, [key]: undefined }));
  }

  function clear() {
    requestId.current = "";
    setDraft(EMPTY);
    setRestored(false);
    setMissing({});
    setStatus("idle");
    try { localStorage.removeItem(DRAFT_KEY); } catch { /* nothing saved */ }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current) return;
    const target = event.currentTarget;
    const problems: Partial<Record<Field, string>> = {};
    if (!draft.business.trim()) problems.business = "Add your business name.";
    if (!draft.name.trim()) problems.name = "Add your name.";
    if (!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(draft.email.trim())) problems.email = "Add an email we can answer, like you@business.com.";
    setMissing(problems);
    const first = (["business", "name", "email"] as const).find((key) => problems[key]);
    if (first) {
      target.querySelector<HTMLInputElement>(`[name="${first}"]`)?.focus();
      return;
    }
    if (!navigator.onLine) {
      setError("You’re offline. Your words are saved here. Send again when you’re back online.");
      setStatus("failed");
      return;
    }
    busy.current = true;
    setStatus("sending");
    setError("");
    requestId.current ||= newId();
    const payload = {
      name: draft.name, business: draft.business, email: draft.email, phone: draft.phone,
      website: new FormData(target).get("website"), requestId: requestId.current,
      message: `Needs: ${draft.need || "Not sure yet"}\n\n${draft.notes}`,
    };
    try {
      const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload), signal: AbortSignal.timeout(20000) });
      const result = await response.json().catch(() => null);
      if (!response.ok || result?.ok !== true) {
        setError(typeof result?.error === "string" ? result.error : "We could not send your request. Please try again.");
        setStatus("failed");
      } else {
        try { localStorage.removeItem(DRAFT_KEY); } catch { /* nothing saved */ }
        setStatus("sent");
      }
    } catch {
      setError("We could not confirm it arrived. Send again: we will only get it once.");
      setStatus("failed");
    } finally { busy.current = false; }
  }

  const hint = checkEmail ? suggestEmail(draft.email) : null;
  const describe = (key: Field) => missing[key] ? { "aria-invalid": true, "aria-describedby": `${key}-error` } : {};
  const problem = (key: Field) => missing[key] && <span className="s-field-error" id={`${key}-error`}>{missing[key]}</span>;

  return <div className="p-brief">
    <div className="p-brief-preview" aria-label="Illustrative business preview"><div><span/><span/><span/></div><p>Illustration · Your brand</p><strong>{draft.business.trim() || "Your business"}</strong><small>Made for you, from the first screen.</small></div>
    {status === "sent" ? <div className="p-success" role="status" tabIndex={-1} ref={done}><h3>We got it.</h3><p>Thank you, {draft.name.trim()}. We’ll answer at {draft.email.trim()}. If that address is wrong, call <a className="s-inline" href={company.phoneHref}>{company.phone}</a>.</p></div> : <form onSubmit={submit} noValidate aria-busy={status === "sending"}>
      <h3>Tell us about your project.</h3>
      <label>Business name<input required name="business" autoComplete="organization" maxLength={300} value={draft.business} onChange={(e) => set("business", e.target.value)} {...describe("business")} />{problem("business")}</label>
      <div className="p-form-row"><label>Your name<input required name="name" autoComplete="name" maxLength={200} value={draft.name} onChange={(e) => set("name", e.target.value)} {...describe("name")} />{problem("name")}</label><label>Phone (optional)<input name="phone" type="tel" autoComplete="tel" maxLength={50} value={draft.phone} onChange={(e) => set("phone", e.target.value)} /></label></div>
      <div><label>Email<input required type="email" name="email" autoComplete="email" maxLength={320} value={draft.email} onChange={(e) => { setCheckEmail(false); set("email", e.target.value); }} onBlur={() => setCheckEmail(true)} {...describe("email")} />{problem("email")}</label>
        {hint && <button type="button" className="s-suggest" onClick={() => set("email", hint)}>Did you mean {hint}?</button>}</div>
      <label>What do you need?<select name="need" value={draft.need} onChange={(e) => set("need", e.target.value)}>{NEEDS.map((need) => <option key={need}>{need}</option>)}</select></label>
      <label>Project details (optional)<textarea name="notes" maxLength={4400} rows={3} value={draft.notes} onChange={(e) => set("notes", e.target.value)} /></label>
      <div className="p-honeypot" aria-hidden="true"><label>Leave this empty<input name="website" type="text" tabIndex={-1} autoComplete="off" /></label></div>
      {restored && <p className="s-draft" role="status">We kept what you typed last time.<button type="button" onClick={clear}>Start over</button></p>}
      <button className="p-pill p-primary" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending…" : status === "failed" ? "Send again" : cta.button} <span aria-hidden="true">↗</span></button>
      {status === "failed" && <p role="alert" className="p-form-error">{error} You can also call <a href={company.phoneHref}>{company.phone}</a> or write to <a href={`mailto:${company.email}`}>{company.email}</a>.</p>}
      <p className="p-form-note">{form.small}</p>
    </form>}
  </div>;
}
