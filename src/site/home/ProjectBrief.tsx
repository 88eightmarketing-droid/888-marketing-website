"use client";

import { useRef, useState, type FormEvent } from "react";
import { form, socials } from "@/data/site";

export default function ProjectBrief() {
  const [business, setBusiness] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const [error, setError] = useState("");
  const busy = useRef(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current) return;
    busy.current = true;
    setStatus("sending");
    setError("");
    const fields = new FormData(event.currentTarget);
    const payload = {
      name: fields.get("name"), business: fields.get("business"), email: fields.get("email"),
      phone: fields.get("phone"), website: fields.get("website"),
      message: `Needs: ${fields.get("need") || "Not sure yet"}\n\n${fields.get("notes") || ""}`,
    };
    try {
      const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload), signal: AbortSignal.timeout(20000) });
      const result = await response.json().catch(() => null);
      if (!response.ok || result?.ok !== true) {
        setError(typeof result?.error === "string" ? result.error : "We could not send your request. Please try again.");
        setStatus("failed");
      } else setStatus("sent");
    } catch {
      setError("We could not confirm delivery. Please try again or contact us on Instagram.");
      setStatus("failed");
    } finally { busy.current = false; }
  }

  return <div className="p-brief">
    <div className="p-brief-preview" aria-label="Illustrative business preview"><div><span/><span/><span/></div><p>Illustration · Your brand</p><strong>{business.trim() || "Your business"}</strong><small>Made for you, from the first screen.</small></div>
    {status === "sent" ? <div className="p-success" role="status"><h3>Request received.</h3><p>Thank you. We’ll be in touch to discuss your project.</p></div> : <form onSubmit={submit} aria-busy={status === "sending"}>
      <h3>Tell us about your project.</h3>
      <label>Business name<input required name="business" autoComplete="organization" maxLength={300} value={business} onChange={event => setBusiness(event.target.value)} placeholder="Your business" /></label>
      <div className="p-form-row"><label>Your name<input required name="name" autoComplete="name" maxLength={200} placeholder="Full name" /></label><label>Phone (optional)<input name="phone" type="tel" autoComplete="tel" maxLength={50} placeholder="Phone number" /></label></div>
      <label>Email<input required type="email" name="email" autoComplete="email" maxLength={320} placeholder="you@business.com" /></label>
      <label>What do you need?<select name="need">{[...form.needs, "Business software / automation"].map(need => <option key={need}>{need}</option>)}</select></label>
      <label>Project details (optional)<textarea name="notes" maxLength={4400} rows={3} placeholder="Tell us what you’re imagining." /></label>
      <div className="p-honeypot" aria-hidden="true"><label>Leave this empty<input name="website" type="text" tabIndex={-1} autoComplete="off" /></label></div>
      <button className="p-pill p-primary" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Get my free proposal"} <span aria-hidden="true">↗</span></button>
      {status === "failed" && <p role="alert" className="p-form-error">{error} <a href={socials[0].href} target="_blank" rel="noreferrer">Message us on Instagram.</a></p>}
      <p className="p-form-note">{form.small}</p>
    </form>}
  </div>;
}
