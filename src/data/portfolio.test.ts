import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { portfolio, systemCases, additionalWork } from "./portfolio.ts";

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
  for (const media of ["showcase/carnitas-desktop.jpg", "showcase/frenemies-phone.jpg", "brand/local-search-phone.jpg"]) {
    assert.ok(existsSync(join(process.cwd(), "public", media)), media);
  }
  assert.ok(additionalWork.every(p => !portfolio.some(project => project.url === p.url)));
});

test("featured systems are represented without linking to private dashboards", () => {
  assert.deepEqual(systemCases.map(project => project.name), [
    "DELFINA Property Solutions", "DelfinaOS", "AngelesOS", "FortisOne West",
  ]);
  assert.equal(systemCases[0].url, "https://delfinasolutions.com");
  assert.ok(systemCases.slice(1).every(project => project.url === "#proposal"));
});
