import Link from "next/link";
import type { ReactNode } from "react";

/** Renders `backtick` spans from the source copy as inline code. */
export function Rich({ text }: { text: string }) {
  const parts = text.split("`");
  return <>{parts.map((p, i) => (i % 2 === 1 ? <code key={i}>{p}</code> : <span key={i}>{p}</span>))}</>;
}

export function ReportFooter({ note }: { note: ReactNode }) {
  return (
    <footer className="rp-foot rp-wrap">
      <span>{note}</span>
      <span>
        <Link href="/">www.888marketing.net</Link>
      </span>
    </footer>
  );
}
