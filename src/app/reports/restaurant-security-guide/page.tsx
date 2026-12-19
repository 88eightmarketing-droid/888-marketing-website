import Link from "next/link";
import type { Metadata } from "next";
import { COMPARISON_ROWS, FAQ, WORRIES } from "@/reports/guide-data";
import { WorryPicker } from "@/reports/WorryPicker";
import { ReportFooter } from "@/reports/Rich";
import "../reports.css";

export const metadata: Metadata = {
  title: "Your Restaurant, Protected: A Plain-English Guide",
  description:
    "From 888 Marketing: how your ordering system, store tablets, and customer information are looked after from day one, explained simply.",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://www.888marketing.net/reports/restaurant-security-guide" },
};

export default function RestaurantSecurityGuide() {
  return (
    <main className="rp guide">
      <div className="rp-wrap">
        <nav className="rp-top" aria-label="Guide header">
          <Link href="/" className="rp-brand">
            888<span>.</span> Marketing
          </Link>
          <small>A guide for restaurant owners</small>
        </nav>
      </div>

      <header className="rp-hero">
        <div className="rp-wrap">
          <p className="rp-eyebrow">888 Marketing · For restaurant owners</p>
          <h1>Your Restaurant, Protected: A Plain-English Guide</h1>
          <p className="rp-lede">
            From 888 Marketing: how your ordering system, store tablets, and customer information are looked after from day one,
            explained simply so you can focus on your food and your guests.
          </p>
        </div>
      </header>

      <div className="rp-wrap">
        <section className="rp-sec">
          <h2>Peace of mind from day one</h2>
          <p>
            Running a restaurant is already a full-time job. Your ordering system should never be one more thing to worry about.
            Everything below is written the way we would explain it to you over coffee: what is already built into your system
            today, and what extra protections, like the ones big chains such as McDonald&apos;s and Taco Bell use, you can add as you grow.
          </p>
          <div className="rp-callout">
            <b>The short version</b>
            <p>
              Your connections are private, logins lock after 5 wrong tries, staff only see what their job needs, walk-in orders
              are kept safe if the Wi-Fi drops, every update is tested before it goes live, and a copy of your records is saved every night.
            </p>
          </div>
        </section>

        <section className="rp-sec">
          <h2>What if...? Tap a worry to see the answer</h2>
          <WorryPicker />
          <div className="print-all" hidden aria-hidden="true">
            {WORRIES.map((w) => (
              <div key={w.id}>
                <h3>{w.question}</h3>
                <p>{w.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="rp-sec">
          <h2>Included today and big-chain add-ons as you grow</h2>
          <p className="rp-cap">Status as of December 19, 2026.</p>
          <div className="rp-tablewrap">
            <table>
              <thead>
                <tr>
                  <th scope="col">Protection</th>
                  <th scope="col">Included today</th>
                  <th scope="col">Big-chain add-ons</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row[0]}>
                    {row.map((cell, i) => (
                      <td key={i}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={{ marginTop: 18 }}>
            Everything marked Yes is part of your system now. The add-ons are the extra layers large chains put in place, and you
            can add them whenever they make sense for your restaurant.
          </p>
        </section>

        <section className="rp-sec">
          <h2>5 questions every restaurant owner asks</h2>
          <div className="faq">
            {FAQ.map((f, i) => (
              <details key={f.title} open={i === 0}>
                <summary>{f.title}</summary>
                <p>{f.detail}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="rp-sec">
          <h2>Want the technical details?</h2>
          <p>
            If your accountant, IT person, or a business partner wants the full technical review, we are happy to share our detailed
            security report with them.
          </p>
          <span className="rp-pill success">Prepared by 888 Marketing</span>
        </section>
      </div>
      <ReportFooter note="Prepared by 888 Marketing · December 19, 2026" />
    </main>
  );
}
