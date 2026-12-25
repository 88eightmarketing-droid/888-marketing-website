import Link from "next/link";
import type { ReactNode } from "react";
import { Mark } from "@/brand/mark";
import "./reading.css";

export function ReadingPage({ title, updated, children }: { title: string; updated?: string; children: ReactNode }) {
  return <main className="reading">
    <nav aria-label="Page navigation"><Link href="/" className="reading-brand" aria-label="888 Marketing, home"><Mark className="reading-mark" /> Marketing</Link><Link href="/#proposal">Start a project ↗</Link></nav>
    <h1>{title}</h1>{updated && <p className="reading-date">Updated {updated}</p>}
    <div className="reading-content">{children}</div>
    <footer><Link href="/">Home</Link><Link href="/software">Software</Link><Link href="/security">Security</Link><Link href="/faq">FAQ</Link><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></footer>
  </main>;
}
