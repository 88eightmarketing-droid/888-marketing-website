import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  ALLERGENS,
  CHECKLIST,
  LAWS,
  OWNERS,
  ROADMAP_PATH,
  STEPS,
} from "../reports/allergen-roadmap-data.ts";

const read = (p: string) => readFileSync(new URL(p, import.meta.url), "utf8");

test("allergen roadmap lives on the branded client path", () => {
  assert.equal(ROADMAP_PATH, "/client/carnitas-el-rincon-allergen-roadmap");
});

test("allergen roadmap lists all 9 major allergens in Spanish and English", () => {
  assert.equal(ALLERGENS.length, 9);
  for (const a of ALLERGENS) {
    assert.ok(a.es.length > 0 && a.en.length > 0);
  }
});

test("allergen roadmap cites SB 68, FDA 21 CFR 101.11 and FALCPA/FASTER, never SB 972", () => {
  const names = LAWS.map((l) => l.name.en).join(" | ");
  assert.match(names, /SB 68/);
  assert.match(names, /21 CFR 101\.11/);
  assert.match(names, /FALCPA \/ FASTER/);
  const all = [
    read("../reports/allergen-roadmap-data.ts"),
    read("../app/client/carnitas-el-rincon-allergen-roadmap/page.tsx"),
    read("../app/client/carnitas-el-rincon-allergen-roadmap/Checklist.tsx"),
  ].join("\n");
  assert.doesNotMatch(all, /SB ?972/i);
});

test("allergen roadmap has 4 steps, 3 owners, and unique checklist ids", () => {
  assert.equal(STEPS.length, 4);
  assert.deepEqual(OWNERS.map((o) => o.id), ["rafa", "mario", "888"]);
  const ids = CHECKLIST.flatMap((g) => g.items.map((i) => i.id));
  assert.equal(new Set(ids).size, ids.length);
  assert.ok(ids.length >= 15);
});

test("allergen roadmap is gated, noindex, and free of tool branding", () => {
  const page = read("../app/client/carnitas-el-rincon-allergen-roadmap/page.tsx");
  assert.match(page, /index: false, follow: false/);
  assert.match(page, /codeMatches/);
  assert.match(page, /cookieMatches/);
  assert.match(page, /\?access=|access/);
  const files = [
    page,
    read("../app/client/carnitas-el-rincon-allergen-roadmap/Checklist.tsx"),
    read("../app/client/carnitas-el-rincon-allergen-roadmap/actions.ts"),
    read("../reports/allergen-roadmap-data.ts"),
  ].join("\n");
  assert.doesNotMatch(files, /grok|cursor|canvas|\bAI\b|artificial intelligence/i);
});
