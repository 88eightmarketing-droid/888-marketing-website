import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { portfolio, additionalWork, serviceVisuals } from "./portfolio.ts";
import { alsoBuilt, software } from "./software.ts";

test("owner's nine projects lead the portfolio in the exact specified order", () => {
  assert.deepEqual(portfolio.slice(0, 9).map(project => project.key), [
    "carnitas", "frenemies", "classeskin", "danielherns", "lalothegiant",
    "getkickz", "empiredetailing", "jellyceeblends", "cleanpuppy",
  ]);
});

test("portfolio entries are unique, use HTTPS and have checked-in image assets", () => {
  assert.equal(new Set(portfolio.map(p => p.key)).size, portfolio.length);
  assert.equal(new Set(portfolio.map(p => new URL(p.url).hostname)).size, portfolio.length);
  for (const project of portfolio) {
    assert.equal(new URL(project.url).protocol, "https:");
    assert.ok(existsSync(join(process.cwd(), "public", project.image)), project.image);
    assert.ok(project.alt.length > 0);
  }
  for (const media of ["showcase/carnitas-desktop.jpg", "showcase/carnitas-phone.jpg", "showcase/carnitas-locator.jpg"]) {
    assert.ok(existsSync(join(process.cwd(), "public", media)), media);
  }
  assert.ok(additionalWork.every(p => !portfolio.some(project => project.url === p.url)));
});

test("featured systems are represented without linking to private dashboards", () => {
  assert.deepEqual([...software, ...alsoBuilt].map(project => project.name), [
    "Angeles OS", "DelfinaOS", "FamilySignal", "Studio 8", "FortisOne West", "DELFINA Property Solutions",
  ]);
  assert.equal(alsoBuilt.find(p => p.name === "FortisOne West")?.link.href, "/#proposal");
  assert.equal(alsoBuilt.find(p => p.name === "DELFINA Property Solutions")?.link.href, "https://delfinasolutions.com");
});

test("real website films and service visuals are available; retired branding never appears", () => {
  assert.deepEqual(portfolio.filter(p => p.film).map(p => p.key), ["classeskin", "getkickz", "jellyceeblends", "cleanpuppy"]);
  for (const project of portfolio) if (project.film) assert.ok(existsSync(join(process.cwd(), "public", project.film)));
  assert.deepEqual(Object.keys(serviceVisuals), ["websites", "google", "content", "brand"]);
  for (const visual of Object.values(serviceVisuals)) assert.ok(existsSync(join(process.cwd(), "public", visual.image)));
  assert.doesNotMatch(JSON.stringify([portfolio, serviceVisuals, additionalWork]), /plumbing.?art|\/made\/pa-/i);
});
