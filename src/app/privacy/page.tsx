import type { Metadata } from "next";
import Link from "next/link";
import { company } from "@/data/company";
import { ReadingPage } from "../legal";

export const metadata: Metadata = { title: "Privacy", description: "What 888 Marketing collects on 888marketing.net, what we do with it, and how to have it corrected or deleted.", alternates: { canonical: "/privacy" } };
export default function Privacy() {
  return <ReadingPage title="Privacy" updated="December 24, 2026">
    <p>This page says what 888 Marketing collects on 888marketing.net and what we do with it.</p>
    <h2>What we collect</h2>
    <p>Only what you type into the proposal form: your name, your business, your email, your phone number if you give it, and your message. The form sends it to us by email so we can reply.</p>
    <p>While you fill in the form, a copy of what you typed is kept in your own browser for up to seven days, so a closed tab does not lose it. It goes away when you send the form or press “Start over”, and we cannot read it from there.</p>
    <p>The site sets no advertising or tracking cookies. Our host, Vercel, keeps standard server logs (such as IP address and pages requested) to run and protect the site, and may count visits anonymously with Vercel Web Analytics, which sets no cookies and does not identify you.</p>
    <h2>What we do with it</h2>
    <p>We use it to answer you and to write the proposal you asked for. We do not sell it, rent it, or add you to a mailing list.</p>
    <p>Services that handle it for us: Vercel (hosting) and Resend (delivering the form to our inbox).</p>
    <h2>Your choices</h2>
    <p>Ask us to see, correct or delete what you sent and we will do it. California residents have these rights under the CCPA; everyone gets them from us.</p>
    <h2>Contact</h2>
    <p>Use the form on the <Link href="/#proposal">home page</Link>, or call <a href={company.phoneHref}>{company.phone}</a>, write to <a href={`mailto:${company.email}`}>{company.email}</a>, or message <a href="https://www.instagram.com/88eightmarketing/">@88eightmarketing</a> on Instagram.</p>
  </ReadingPage>;
}
