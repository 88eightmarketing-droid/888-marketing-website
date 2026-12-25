"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { company, nav } from "@/data/company";

/** Phone and tablet menu. Escape, a link, or a tap outside closes it. */
export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    const onPointer = (event: PointerEvent) => {
      if (!box.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <div className="s-menu" ref={box}>
      <button ref={button} type="button" className="s-menu-button" aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen((v) => !v)}>
        <span className="s-menu-icon" data-open={open} aria-hidden="true" />
        <span className="s-sr">{open ? "Close menu" : "Open menu"}</span>
      </button>
      <nav id="site-menu" className="s-menu-panel" aria-label="Menu" hidden={!open}>
        {nav.map((item) => <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}<span aria-hidden="true">→</span></Link>)}
        <a href={company.phoneHref} className="s-menu-call">Call {company.phone}</a>
      </nav>
    </div>
  );
}
