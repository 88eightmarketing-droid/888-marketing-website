import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { alsoBuilt, software } from "./software.ts";
import { security, securityChecks } from "./security.ts";
import { about, company, howWeWork, nav } from "./company.ts";
import { canDo, homeProof, proof } from "./proof.ts";
import { portfolio } from "./portfolio.ts";
import { suggestEmail } from "../lib/email-hint.ts";

const rendered = JSON.stringify([software, alsoBuilt, security, securityChecks, about, company, howWeWork, nav, proof, canDo]);

test("each system has its own page, an owner, a status and a full story", () => {
  assert.deepEqual(software.map((s) => s.slug), ["angeles-os", "delfina-os", "familysignal", "studio-8"]);
  for (const s of software) {
    assert.ok(s.owner.length > 10 && s.usedBy.length > 10 && s.status, s.slug);
    assert.equal(s.flow.length, 4, s.slug);
    assert.equal(s.features.length, 6, s.slug);
    assert.ok(s.safeguards.length >= 3, s.slug);
    assert.ok(s.summary.length <= 230, `${s.slug} description is too long for search`);
  }
});

test("private projects, sign-in addresses and invented proof never reach the page", () => {
  // The names themselves stay out of this repository: one per line in an ignored file on the machine that releases.
  const list = join(process.cwd(), "private-words.txt");
  if (existsSync(list)) for (const word of readFileSync(list, "utf8").split("\n").filter(Boolean)) assert.ok(!rendered.toLowerCase().includes(word), "a private name is on the page");
  for (const text of [rendered, readFileSync(join(process.cwd(), "src/data/site.ts"), "utf8")]) assert.doesNotMatch(text, /\bpilot\b|daily backup|backed up daily|all four are working/i);
  assert.doesNotMatch(rendered, /vercel\.app|\/login|\/studio\b|app\.familysignal|app\.delfina/i);
  assert.doesNotMatch(rendered, /award|#1|guarantee|unhackable|bank[- ]grade|military[- ]grade|compliant|insured|24\/7|fully secure|years of experience/i);
  assert.doesNotMatch(rendered, /\d+ ?%|\d+ (stores|clients|orders|employees)/i);
  assert.doesNotMatch(rendered, /—/);
});

test("FamilySignal says what it is not", () => {
  const app = software.find((s) => s.slug === "familysignal")!;
  assert.match(app.limits ?? "", /does not replace 911/);
  assert.match(app.limits ?? "", /not been independently audited/);
  assert.doesNotMatch(JSON.stringify(app), /\bsecure\b|mesh|bluetooth/i);
});

test("Studio 8 does not claim the parts that are switched off", () => {
  const studio = JSON.stringify(software.find((s) => s.slug === "studio-8"));
  assert.doesNotMatch(studio, /security check|booking email|autopilot|post(s|ing)? (by itself|automatically)|AI writ|practice customers|learns by itself/i);
});

test("Angeles OS says who owns it and claims no registration", () => {
  assert.match(software[0].owner, /proprietary to 888 Marketing/);
  assert.doesNotMatch(rendered, /patent|trademark|registered (mark|trade)/i);
});

test("proof points at real client sites and quotes nobody", () => {
  for (const key of Object.keys(canDo)) assert.ok(portfolio.some((p) => p.key === key), key);
  for (const key of homeProof) assert.ok(canDo[key]?.length, key);
  assert.doesNotMatch(JSON.stringify([proof, canDo]), /[“”]|\bstars?\b|testimonial|\d+ ?(%|x\b)/i);
});

test("email slips get a suggestion and good addresses do not", () => {
  assert.equal(suggestEmail("ana@gmial.com"), "ana@gmail.com");
  assert.equal(suggestEmail(" ana@Gmail.con "), "ana@gmail.com");
  assert.equal(suggestEmail("ana@gmail.com"), null);
  assert.equal(suggestEmail("ana"), null);
});
