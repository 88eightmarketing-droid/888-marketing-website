import Link from "next/link";
import type { ReactNode } from "react";
import "./reading.css";

export function ReadingPage({ title, updated, children }: { title: string; updated?: string; children: ReactNode }) {
  return <main className="reading">
    <nav aria-label="Page navigation"><Link href="/" className="reading-brand">888<span>.</span> Marketing</Link><Link href="/#proposal">Start a project ↗</Link></nav>
    <h1>{title}</h1>{updated && <p className="reading-date">Updated {updated}</p>}
    <div className="reading-content">{children}</div>
    <footer><Link href="/">Home</Link><Link href="/faq">FAQ</Link><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></footer>
  </main>;
}
