import assert from "node:assert/strict";
import test from "node:test";
import { demoProject } from "../../data/demo/demo-project.ts";
import { createDemoBrandKit } from "./brand-data.ts";
import { isBrandKitComplete, mergeBrandIntoProject } from "./brand-storage.ts";

test("mergeBrandIntoProject changes only project metadata and brand", () => {
  const kit = createDemoBrandKit(demoProject);
  kit.lastUpdated = "2026-07-16T10:00:00.000Z";
  const result = mergeBrandIntoProject(demoProject, kit);
  assert.deepEqual(result.founder, demoProject.founder);
  assert.deepEqual(result.market, demoProject.market);
  assert.deepEqual(result.path, demoProject.path);
  assert.deepEqual(result.launch, demoProject.launch);
  assert.equal(result.brand.foundation.audience, kit.foundation.targetAudience);
  assert.equal(result.updatedAt, kit.lastUpdated);
  assert.equal(result.stage, "brand");
});

test("brand readiness remains outside the limited Project brand schema", () => {
  const kit = createDemoBrandKit(demoProject);
  kit.ready = true;
  const result = mergeBrandIntoProject(demoProject, kit);
  assert.equal("ready" in result.brand, false);
  assert.equal(kit.ready, true);
});

test("demo Brand Kit includes consistent storage metadata", () => {
  const kit = createDemoBrandKit(demoProject);
  assert.equal(kit.version, 1);
  assert.equal(kit.updatedAt, kit.lastUpdated);
});

test("Brand Ready requires the complete Starter Brand Kit", () => {
  const kit = createDemoBrandKit(demoProject);
  assert.equal(isBrandKitComplete(kit), false);
  const complete = { ...kit, messaging: { ...kit.messaging, selectedTagline: kit.messaging.taglineDirections[0] } };
  assert.equal(isBrandKitComplete(complete), true);
  assert.equal(isBrandKitComplete({ ...complete, foundation: { ...complete.foundation, positioning: "" } }), false);
});
