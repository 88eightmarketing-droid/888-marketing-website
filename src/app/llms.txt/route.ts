import { contact, intro, services, steps, work } from "@/data/studio";
import { profiles, SITE } from "@/brand/profiles";

/**
 * llms.txt: a plain summary for AI assistants, read from the same copy as the
 * homepage. Claims rule applies: nothing here we could not show.
 * Reach is businesses worldwide (owner, 30 Nov 2026), not one city.
 */
export const dynamic = "force-static";

export function GET() {
  const body = [
    "# 888 Marketing",
    "",
    `> ${intro.text}`,
    "",
    "888 Marketing is a design studio that works with businesses worldwide: restaurants, trades, beauty, wellness, events, professional services and retail.",
    "",
    "## Services",
    ...services.items.map((s) => `- ${s.name}: ${s.line} (${s.points.join(", ")})`),
    "",
    "## How it works",
    ...steps.items.map((s) => `- ${s.name}: ${s.body}`),
    "- Hosting is included. Business email is not: we recommend Google Workspace, billed by Google, and set up its records.",
    "",
    "## Selected work",
    ...work.projects.map((p) => `- [${p.reel.client}](${p.reel.url}): ${p.reel.credits.join(", ")}`),
    "",
    "## Links",
    `- [Website](${SITE})`,
    `- [Start a project](${SITE}/#contact): ${contact.text}`,
    ...profiles.map((p) => `- [${p.label}](${p.href})`),
    "",
  ].join("\n");
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
