import assert from "node:assert/strict";
import test from "node:test";

import { demoProject } from "../../../data/demo/demo-project.ts";
import { BUSINESS_MODELS, DEFAULT_WEIGHTS } from "../path-data.ts";
import {
  calculateWeightedScore,
  getPathRecommendation,
  normalizeBusinessModelScore,
  rankBusinessModels,
} from "./path-scoring.ts";

test("normalizeBusinessModelScore reverses negative dimensions", () => {
  assert.equal(normalizeBusinessModelScore("Demand", 8), 8);
  assert.equal(normalizeBusinessModelScore("StartupCost", 8), 2);
  assert.equal(normalizeBusinessModelScore("TimeRequired", 3), 7);
  assert.equal(normalizeBusinessModelScore("OperationalComplexity", 9), 1);
  assert.equal(normalizeBusinessModelScore("Risk", 6), 4);
});

test("calculateWeightedScore reacts to founder conditions and weights", () => {
  const digital = BUSINESS_MODELS.find((model) => model.type === "digital-products");
  assert.ok(digital);
  const score = calculateWeightedScore(digital, demoProject, DEFAULT_WEIGHTS);
  assert.ok(score >= 0 && score <= 10);
  const changed = calculateWeightedScore(digital, demoProject, { ...DEFAULT_WEIGHTS, lowBudget: 10, scalability: 0 });
  assert.notEqual(score, changed);
});

test("rankBusinessModels is deterministic and sorts descending", () => {
  const first = rankBusinessModels(BUSINESS_MODELS, demoProject, DEFAULT_WEIGHTS);
  const second = rankBusinessModels(BUSINESS_MODELS, demoProject, DEFAULT_WEIGHTS);
  assert.deepEqual(first, second);
  assert.equal(first.length, 7);
  assert.ok(first.every((item, index) => index === 0 || first[index - 1].overallScore >= item.overallScore));
});

test("getPathRecommendation returns best, alternative, and deferred models", () => {
  const ranked = rankBusinessModels(BUSINESS_MODELS, demoProject, DEFAULT_WEIGHTS);
  const recommendation = getPathRecommendation(ranked);
  assert.equal(recommendation.bestFit.type, ranked[0].type);
  assert.equal(recommendation.alternative.type, ranked[1].type);
  assert.ok(recommendation.notYet.length >= 1);
  assert.notEqual(recommendation.bestFit.type, recommendation.alternative.type);
});
