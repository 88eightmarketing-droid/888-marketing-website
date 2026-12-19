import { services, systems } from "@/data/site";
import { portfolio, systemCases, additionalWork } from "@/data/portfolio";

export function GET() {
  const text = [
    "# 888 Marketing",
    "",
    "> Independent Bay Area design and technology studio building custom websites, brand identities and business systems.",
    "",
    "## Services",
    ...services.items.map(s => "- " + s.kicker + ": " + s.body),
    "",
    "## Business systems",
    ...systems.items.map(s => "- " + s.title + ": " + s.body),
    "",
    "## Selected work",
    ...portfolio.map(p => "- [" + p.name + "](" + p.url + ")"),
    ...additionalWork.map(p => "- [" + p.name + "](" + p.url + ")"),
    "",
    "## Featured systems built by 888 Marketing",
    ...systemCases.map(p => "- " + p.name + ": " + p.description),
    "",
    "## More information",
    "- [Website](https://www.888marketing.net/)",
    "- [FAQ](https://www.888marketing.net/faq)",
    "- [Privacy](https://www.888marketing.net/privacy)",
    "- [Terms](https://www.888marketing.net/terms)",
    "- [Request a proposal](https://www.888marketing.net/#proposal)",
  ].join("\n");
  return new Response(text + "\n", { headers: { "content-type": "text/plain; charset=utf-8", ...(process.env.VERCEL_ENV === "preview" ? { "X-Robots-Tag": "noindex, nofollow" } : {}) } });
}
