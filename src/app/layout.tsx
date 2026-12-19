import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Use the checked-in font masters: reproducible builds without external font requests.
const anton = localFont({ src: "./fonts/Anton-Regular.ttf", variable: "--font-anton", weight: "400", preload: false, display: "swap" });
const inter = localFont({ src: "./fonts/InterTight-Medium.ttf", variable: "--font-inter", weight: "500", display: "swap" });
const mono = localFont({ src: "./fonts/GeistMono-Regular.ttf", variable: "--font-mono", weight: "400", display: "swap" });

const SITE = "https://www.888marketing.net";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: "888 Marketing — Websites, Brands & Business Systems", template: "%s · 888 Marketing" },
  description: "888 Marketing is an independent Bay Area design and technology studio building custom websites, brand identities, content, local search and business systems.",
  keywords: ["web design studio", "brand identity", "website design and development", "Bay Area web design", "small business branding"],
  openGraph: {
    type: "website",
    url: SITE,
    siteName: "888 Marketing",
    title: "888 Marketing — Websites, Brands & Business Systems",
    description: "888 Marketing is an independent Bay Area design and technology studio building custom websites, brand identities, content, local search and business systems.",
  },
  twitter: { card: "summary_large_image", title: "888 Marketing — Websites, Brands & Business Systems", description: "888 Marketing is an independent Bay Area design and technology studio building custom websites, brand identities, content, local search and business systems." },
  alternates: { canonical: SITE },
  // This site exists to be found (the inverse of agency-previews).
  robots: process.env.VERCEL_ENV === "preview" ? { index: false, follow: false } : { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={[anton.variable, inter.variable, mono.variable, "antialiased"].join(" ")}>
      <body className="font-sans">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "Organization", name: "888 Marketing", url: SITE, sameAs: ["https://www.instagram.com/88eightmarketing/", "https://www.facebook.com/profile.php?id=61592828743883", "https://www.youtube.com/@88eightmarketing", "https://www.threads.com/@88eightmarketing"] }).replace(/</g, "\\u003c") }} />
        {children}
      </body>
    </html>
  );
}
