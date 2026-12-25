import { services, systems } from "@/data/site";
import { portfolio, additionalWork } from "@/data/portfolio";
import { alsoBuilt, software } from "@/data/software";
import { security } from "@/data/security";
import { company } from "@/data/company";

export function GET() {
  const text = [
    "# 888 Marketing",
    "",
    "> Software company and marketing agency in San Jose, California. 888 builds websites, brands and the software businesses run on.",
    "",
    "## Software built by 888",
    ...software.map(s => "- [" + s.name + "](https://www.888marketing.net/software/" + s.slug + "): " + s.summary + " Status: " + s.status + ". " + s.owner + (s.limits ? " " + s.limits : "")),
    ...alsoBuilt.map(s => "- " + s.name + ": " + s.body),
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
    "## Security, today",
    ...security.groups.flatMap(g => g.items.map(i => "- " + i.title + ": " + i.body)),
    ...security.honest.items.map(i => "- Not claimed: " + i),
    "",
    "## More information",
    "- [Website](https://www.888marketing.net/)",
    "- [Software](https://www.888marketing.net/software)",
    "- [Client work](https://www.888marketing.net/work)",
    "- [Services](https://www.888marketing.net/services)",
    "- [Security](https://www.888marketing.net/security)",
    "- [How we work](https://www.888marketing.net/how-we-work)",
    "- [About](https://www.888marketing.net/about)",
    "- Phone: " + company.phone + ", email: " + company.email,
    "- [FAQ](https://www.888marketing.net/faq)",
    "- [Privacy](https://www.888marketing.net/privacy)",
    "- [Terms](https://www.888marketing.net/terms)",
    "- [Request a proposal](https://www.888marketing.net/#proposal)",
  ].join("\n");
  return new Response(text + "\n", { headers: { "content-type": "text/plain; charset=utf-8", ...(process.env.VERCEL_ENV === "preview" ? { "X-Robots-Tag": "noindex, nofollow" } : {}) } });
}
