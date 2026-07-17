import type { BusinessModel, BusinessModelScores, BusinessModelType, Project, ScoreValue } from "@/types/project";
import type { PathWeights } from "../path-data";

const NEGATIVE_DIMENSIONS: readonly (keyof BusinessModelScores)[] = ["StartupCost", "TimeRequired", "OperationalComplexity", "Risk"];

export type RankedBusinessModel = BusinessModel & {
  scores: BusinessModelScores;
  overallScore: number;
};

export type PathRecommendation = {
  bestFit: RankedBusinessModel;
  alternative: RankedBusinessModel;
  notYet: RankedBusinessModel[];
};

export function normalizeBusinessModelScore(dimension: keyof BusinessModelScores, score: ScoreValue): number {
  return NEGATIVE_DIMENSIONS.includes(dimension) ? 10 - score : score;
}

function clampScore(value: number): ScoreValue {
  return Math.round(Math.min(10, Math.max(0, value))) as ScoreValue;
}

export function calculateFounderFit(model: BusinessModel, project: Project): ScoreValue {
  const { founder } = project;
  const preferences = founder.preferences;
  let fit = model.scores.FounderFit;
  const experience = `${founder.experience} ${founder.skills.join(" ")}`.toLowerCase();
  const skillMatches: Record<BusinessModelType, readonly string[]> = {
    "handmade-products": ["craft", "crochet", "handmade", "制作", "手作", "钩织"],
    "digital-products": ["design", "writing", "research", "设计", "写作", "研究"],
    services: ["consult", "communication", "strategy", "咨询", "沟通", "策略"],
    courses: ["teach", "training", "coach", "教学", "培训", "指导"],
    membership: ["community", "operation", "社群", "运营"],
    "content-business": ["writing", "photo", "video", "写作", "摄影", "内容"],
    "brand-partnerships": ["marketing", "sales", "audience", "营销", "销售", "受众"],
  };
  if (skillMatches[model.type].some((term) => experience.includes(term))) fit += 2;
  if (!preferences.inventory && model.type === "handmade-products") fit -= 3;
  if (preferences.inventory && model.type === "handmade-products") fit += 1;
  if (founder.weeklyHours > 0 && founder.weeklyHours <= 10 && ["services", "handmade-products", "membership", "content-business"].includes(model.type)) fit -= 2;
  if (founder.budget > 0 && founder.budget <= 2000 && ["digital-products", "services", "content-business"].includes(model.type)) fit += 1;
  if (founder.revenueGoal >= 10000 && ["services", "courses", "digital-products", "brand-partnerships"].includes(model.type)) fit += 1;
  if (!preferences.showFace && model.type === "content-business") fit -= 1;
  if (!preferences.showFace && model.type === "courses") fit -= 1;
  if (!preferences.oneToOneService && model.type === "services") fit -= 3;
  if (preferences.oneToOneService && model.type === "services") fit += 2;
  if (preferences.contentCreation && ["content-business", "courses", "membership", "brand-partnerships"].includes(model.type)) fit += 2;
  if (!preferences.contentCreation && ["content-business", "membership"].includes(model.type)) fit -= 2;
  if (preferences.digitalProducts && ["digital-products", "courses"].includes(model.type)) fit += 2;
  if (!preferences.digitalProducts && model.type === "digital-products") fit -= 2;
  if (preferences.internationalMarket && ["digital-products", "content-business", "courses"].includes(model.type)) fit += 1;
  return clampScore(fit);
}

export function calculateWeightedScore(model: BusinessModel, project: Project, weights: PathWeights): number {
  const founderFit = calculateFounderFit(model, project);
  const weighted = [
    { value: normalizeBusinessModelScore("StartupCost", model.scores.StartupCost), weight: weights.lowBudget },
    { value: normalizeBusinessModelScore("OperationalComplexity", model.scores.OperationalComplexity), weight: weights.lowBudget * 0.35 },
    { value: normalizeBusinessModelScore("TimeRequired", model.scores.TimeRequired), weight: weights.limitedTime },
    { value: normalizeBusinessModelScore("ProfitPotential", model.scores.ProfitPotential), weight: weights.incomePotential },
    { value: normalizeBusinessModelScore("Demand", model.scores.Demand), weight: weights.incomePotential * 0.45 },
    { value: normalizeBusinessModelScore("Risk", model.scores.Risk), weight: weights.incomePotential * 0.3 },
    { value: normalizeBusinessModelScore("Scalability", model.scores.Scalability), weight: weights.scalability },
    { value: normalizeBusinessModelScore("SpeedToTest", model.scores.SpeedToTest), weight: weights.fastValidation },
    { value: founderFit, weight: weights.lifestyleFit },
  ];
  const totalWeight = weighted.reduce((sum, item) => sum + item.weight, 0);
  const total = weighted.reduce((sum, item) => sum + item.value * item.weight, 0);
  return Number((total / totalWeight).toFixed(1));
}

export function rankBusinessModels(models: readonly BusinessModel[], project: Project, weights: PathWeights): RankedBusinessModel[] {
  return models.map((model) => ({ ...model, scores: { ...model.scores, FounderFit: calculateFounderFit(model, project) }, overallScore: calculateWeightedScore(model, project, weights) }))
    .sort((a, b) => b.overallScore - a.overallScore || a.type.localeCompare(b.type));
}

export function getPathRecommendation(rankedModels: readonly RankedBusinessModel[]): PathRecommendation {
  if (rankedModels.length < 3) throw new Error("At least three business models are required");
  return { bestFit: rankedModels[0], alternative: rankedModels[1], notYet: rankedModels.slice(-2).reverse() };
}
