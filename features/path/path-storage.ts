import type { BusinessModel, BusinessModelType, Project } from "@/types/project";
import type { PathPreset, PathWeights } from "./path-data";

export const HOME_STORAGE_KEY = "soloa.project.v1";
export const EXPLORE_REACTIONS_KEY = "soloa.explore.reactions.v1";
export const PATH_STORAGE_KEY = "soloa.path.settings.v1";

export type ValidationStatus = Record<BusinessModelType, boolean>;
const DEFAULT_WEIGHTS: PathWeights = { lowBudget: 10, limitedTime: 9, incomePotential: 6, scalability: 4, fastValidation: 10, lifestyleFit: 8 };

function homeIsComplete(project: Project) {
  return Boolean(project.businessIdea?.summary?.trim() && project.businessIdea.problem.trim() && project.businessIdea.solution.trim() && project.businessIdea.category.trim() && project.founder?.skills?.length && project.founder.experience.trim() && project.founder.weeklyHours > 0 && project.founder.currency.trim() && project.founder.revenueGoal > 0 && project.founder.targetMarket.trim() && project.goals?.primary?.trim() && project.goals.priority.trim() && project.goals.timeframe.trim());
}
export type PathSettings = {
  version: 1;
  updatedAt: string;
  preset: PathPreset;
  weights: PathWeights;
  selectedPath: BusinessModelType | null;
  alternativePath: BusinessModelType | null;
  notYetChoices: BusinessModelType[];
  validationStatus: ValidationStatus;
  confirmed: boolean;
};

export const DEFAULT_PATH_SETTINGS: PathSettings = {
  version: 1,
  updatedAt: "",
  preset: "lean-start",
  weights: DEFAULT_WEIGHTS,
  selectedPath: null,
  alternativePath: null,
  notYetChoices: [],
  validationStatus: { "handmade-products": false, "digital-products": false, services: false, courses: false, membership: false, "content-business": false, "brand-partnerships": false },
  confirmed: false,
};

export function readHomeProject(): Project | null {
  const raw = window.localStorage.getItem(HOME_STORAGE_KEY);
  if (!raw) return null;
  try {
    const project = JSON.parse(raw) as Project;
    return homeIsComplete(project) ? project : null;
  } catch { return null; }
}

export function hasExploreData(project: Project): boolean {
  const hasSavedOpportunity = project.market.opportunities.length > 0;
  const hasExploreState = readReactionCount() > 0;
  return hasSavedOpportunity || hasExploreState;
}

export function readSavedOpportunityCount(): number {
  return readReactionCount("save");
}

function readReactionCount(only?: "save"): number {
  const raw = window.localStorage.getItem(EXPLORE_REACTIONS_KEY);
  if (!raw) return 0;
  try {
    const parsed = JSON.parse(raw) as { reactions?: Record<string, string> } | Record<string, string>;
    const reactions = "reactions" in parsed ? parsed.reactions ?? {} : parsed;
    const valid = Object.values(reactions).filter((reaction) => reaction === "save" || reaction === "question" || reaction === "dismiss");
    return only ? valid.filter((reaction) => reaction === only).length : valid.length;
  } catch { return 0; }
}

export function readPathSettings(): PathSettings {
  const raw = window.localStorage.getItem(PATH_STORAGE_KEY);
  if (!raw) return DEFAULT_PATH_SETTINGS;
  try {
    const parsed = JSON.parse(raw) as Partial<PathSettings>;
    if (!parsed.weights || !parsed.validationStatus) return DEFAULT_PATH_SETTINGS;
    return { ...DEFAULT_PATH_SETTINGS, ...parsed, version: 1 };
  }
  catch { return DEFAULT_PATH_SETTINGS; }
}

export function savePathSettings(settings: PathSettings): void {
  window.localStorage.setItem(PATH_STORAGE_KEY, JSON.stringify({ ...settings, version: 1, updatedAt: new Date().toISOString() }));
}

export function confirmProjectPath(project: Project, path: BusinessModel): Project {
  const saved: Project = { ...project, stage: "path", updatedAt: new Date().toISOString(), path };
  window.localStorage.setItem(HOME_STORAGE_KEY, JSON.stringify(saved));
  return saved;
}
