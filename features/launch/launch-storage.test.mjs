import assert from "node:assert/strict";
import test from "node:test";

import { demoProject } from "../../data/demo/demo-project.ts";
import { createDemoLaunchDraft } from "./launch-data.ts";
import {
  getLaunchReadiness,
  mergeLaunchIntoProject,
  parseLaunchDraft,
} from "./launch-storage.ts";

test("parseLaunchDraft safely restores a valid saved draft", () => {
  const draft = createDemoLaunchDraft(demoProject);
  assert.deepEqual(parseLaunchDraft(JSON.stringify(draft)), draft);
  assert.equal(parseLaunchDraft("not-json"), null);
});

test("Launch draft includes consistent storage metadata", () => {
  const draft = createDemoLaunchDraft(demoProject);
  assert.equal(draft.version, 1);
  assert.equal(draft.updatedAt, draft.lastUpdated);
});

test("mergeLaunchIntoProject only replaces launch data and launch metadata", () => {
  const draft = createDemoLaunchDraft(demoProject);
  const result = mergeLaunchIntoProject(demoProject, {
    ...draft,
    lastUpdated: "2026-07-16T12:00:00.000Z",
  });

  assert.deepEqual(result.founder, demoProject.founder);
  assert.deepEqual(result.market, demoProject.market);
  assert.deepEqual(result.path, demoProject.path);
  assert.deepEqual(result.brand, demoProject.brand);
  assert.equal(result.stage, "launch");
  assert.equal(result.launch.plan.offer, draft.firstOffer.offerName);
  assert.deepEqual(result.launch.plan.channels, [
    draft.channels.primaryChannel,
    draft.channels.secondaryChannel,
  ]);
  assert.deepEqual(result.launch.validation.successMetrics, draft.validation.successMetrics);
});

test("readiness requires every planner section but never auto-confirms Ready to Launch", () => {
  const draft = createDemoLaunchDraft(demoProject);
  const complete = getLaunchReadiness(draft, true, true);

  assert.equal(complete.checks.length, 6);
  assert.equal(complete.completed, 6);
  assert.equal(complete.canConfirm, true);
  assert.equal(complete.readyToLaunch, false);

  const confirmed = getLaunchReadiness(
    { ...draft, validation: { ...draft.validation, decision: "ready" } },
    true,
    true,
  );
  assert.equal(confirmed.readyToLaunch, true);

  const incomplete = getLaunchReadiness(
    { ...draft, pricing: { ...draft.pricing, minimumViablePrice: "" } },
    true,
    true,
  );
  assert.equal(incomplete.canConfirm, false);
  assert.equal(incomplete.readyToLaunch, false);
});
