import type { Metadata } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import { company, SITE } from "@/data/company";
import "./globals.css";

// Use the checked-in font masters: reproducible builds without external font requests.
const anton = localFont({ src: "./fonts/Anton-Regular.ttf", variable: "--font-anton", weight: "400", preload: false, display: "swap" });
const inter = localFont({ src: "./fonts/InterTight-Medium.ttf", variable: "--font-inter", weight: "500", display: "swap" });
const mono = localFont({ src: "./fonts/GeistMono-Regular.ttf", variable: "--font-mono", weight: "400", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: "888 Marketing | Software, websites and brands", template: "%s · 888 Marketing" },
  description: "888 is a software company and marketing agency in one team. We build the websites customers see and the software businesses run on.",
  keywords: ["custom business software", "restaurant software", "website design and development", "brand identity", "software company San Jose"],
  openGraph: {
    type: "website",
    url: SITE,
    siteName: "888 Marketing",
    title: "888 Marketing | Software, websites and brands",
    description: "888 is a software company and marketing agency in one team. We build the websites customers see and the software businesses run on.",
  },
  twitter: { card: "summary_large_image", title: "888 Marketing | Software, websites and brands", description: "888 is a software company and marketing agency in one team. We build the websites customers see and the software businesses run on." },
  alternates: { canonical: SITE },
  // This site exists to be found (the inverse of agency-previews).
  robots: process.env.VERCEL_ENV === "preview" ? { index: false, follow: false } : { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={[anton.variable, inter.variable, mono.variable, "antialiased"].join(" ")}>
      <body className="font-sans">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "Organization", name: company.name, url: SITE, description: "Software company and marketing agency", telephone: "+1-408-201-4485", email: company.email, founder: { "@type": "Person", name: company.owner }, address: { "@type": "PostalAddress", addressLocality: "San Jose", addressRegion: "CA", addressCountry: "US" }, sameAs: ["https://www.instagram.com/88eightmarketing/", "https://www.facebook.com/profile.php?id=61592828743883", "https://www.youtube.com/@88eightmarketing", "https://www.threads.com/@88eightmarketing"] }).replace(/</g, "\\u003c") }} />
        {children}
        {/* Anonymous visit counter, no cookies: Vercel Web Analytics. Live site only. The privacy page describes it. */}
        {process.env.VERCEL_ENV === "production" && <Script src="/_vercel/insights/script.js" strategy="afterInteractive" />}
      </body>
    </html>
  );
}
