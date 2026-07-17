import assert from "node:assert/strict";
import test from "node:test";

import { readExploreReactions, saveExploreReactions } from "./explore-storage.ts";

function withStorage(entries, run) {
  const values = new Map(entries);
  globalThis.window = { localStorage: { getItem: (key) => values.get(key) ?? null, setItem: (key, value) => values.set(key, value) } };
  try { return run(values); } finally { delete globalThis.window; }
}

test("Explore reactions use a versioned record and recover from invalid values", () => {
  withStorage([], (values) => {
    saveExploreReactions({ insight: "save" });
    const saved = JSON.parse(values.get("soloa.explore.reactions.v1"));
    assert.equal(saved.version, 1);
    assert.ok(saved.updatedAt);
    assert.deepEqual(saved.reactions, { insight: "save" });
    assert.deepEqual(readExploreReactions(), { insight: "save" });
  });
  withStorage([["soloa.explore.reactions.v1", JSON.stringify({ insight: "invalid" })]], () => {
    assert.deepEqual(readExploreReactions(), {});
  });
});
