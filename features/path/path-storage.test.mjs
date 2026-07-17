import assert from "node:assert/strict";
import test from "node:test";

import { DEFAULT_PATH_SETTINGS, hasExploreData, readPathSettings, savePathSettings } from "./path-storage.ts";

function withStorage(entries, run) {
  const values = new Map(entries);
  globalThis.window = { localStorage: { getItem: (key) => values.get(key) ?? null, setItem: (key, value) => values.set(key, value) } };
  try { return run(values); } finally { delete globalThis.window; }
}

test("Path settings use version metadata and malformed nested values fall back", () => {
  withStorage([], (values) => {
    savePathSettings(DEFAULT_PATH_SETTINGS);
    const saved = JSON.parse(values.get("soloa.path.settings.v1"));
    assert.equal(saved.version, 1);
    assert.ok(saved.updatedAt);
  });
  withStorage([["soloa.path.settings.v1", JSON.stringify({ weights: null, confirmed: true })]], () => {
    assert.deepEqual(readPathSettings(), DEFAULT_PATH_SETTINGS);
  });
});

test("Explore completion requires at least one valid reaction", () => {
  const project = { market: { opportunities: [] } };
  withStorage([["soloa.explore.reactions.v1", JSON.stringify({ version: 1, updatedAt: "2026-07-17T00:00:00.000Z", reactions: {} })]], () => {
    assert.equal(hasExploreData(project), false);
  });
  withStorage([["soloa.explore.reactions.v1", JSON.stringify({ version: 1, updatedAt: "2026-07-17T00:00:00.000Z", reactions: { a: "question" } })]], () => {
    assert.equal(hasExploreData(project), true);
  });
});
