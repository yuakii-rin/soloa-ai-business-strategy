import assert from "node:assert/strict";
import test from "node:test";

import { demoProject } from "../../data/demo/demo-project.ts";
import { restoreProject, saveProject } from "./project-storage.ts";

function withStorage(entries, run) {
  const values = new Map(entries);
  globalThis.window = {
    localStorage: {
      getItem: (key) => values.get(key) ?? null,
      setItem: (key, value) => values.set(key, value),
      removeItem: (key) => values.delete(key),
    },
  };
  try { return run(values); } finally { delete globalThis.window; }
}

test("restoreProject rejects malformed and incomplete project data", () => {
  withStorage([["soloa.project.v1", "not-json"]], () => {
    assert.equal(restoreProject().businessIdea.summary, "");
  });
  withStorage([["soloa.project.v1", JSON.stringify({ businessIdea: { summary: "partial" } })]], () => {
    assert.equal(restoreProject().businessIdea.summary, "");
  });
});

test("saveProject writes version metadata and invalidates downstream gates after an upstream edit", () => {
  withStorage([
    ["soloa.path.settings.v1", JSON.stringify({ confirmed: true })],
    ["soloa.brand.kit.v1", JSON.stringify({ ready: true })],
    ["soloa.launch.plan.v1", JSON.stringify({ validation: { decision: "ready" } })],
  ], (values) => {
    const saved = saveProject({ ...demoProject, stage: "launch" });
    assert.equal(saved.version, 1);
    assert.equal(saved.stage, "home");
    assert.equal(JSON.parse(values.get("soloa.path.settings.v1")).confirmed, false);
    assert.equal(JSON.parse(values.get("soloa.brand.kit.v1")).ready, false);
    assert.equal(JSON.parse(values.get("soloa.launch.plan.v1")).validation.decision, "revision");
  });
});

test("saveProject preserves the current stage when Home data was only restored", () => {
  withStorage([["soloa.project.v1", JSON.stringify(demoProject)]], () => {
    const saved = saveProject(demoProject);
    assert.equal(saved.stage, demoProject.stage);
  });
});
