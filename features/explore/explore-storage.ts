import type { Project } from "@/types/project";

export const HOME_STORAGE_KEY = "soloa.project.v1";
export const EXPLORE_REACTIONS_KEY = "soloa.explore.reactions.v1";

export type ExploreReaction = "save" | "question" | "dismiss";
export type ExploreReactions = Record<string, ExploreReaction>;
type ExploreReactionRecord = { version: 1; updatedAt: string; reactions: ExploreReactions };

function validReactions(value: unknown): value is ExploreReactions {
  return Boolean(value && typeof value === "object" && Object.values(value).every((reaction) => reaction === "save" || reaction === "question" || reaction === "dismiss"));
}

function homeIsComplete(project: Project) {
  return Boolean(project.businessIdea?.summary?.trim() && project.businessIdea.problem.trim() && project.businessIdea.solution.trim() && project.businessIdea.category.trim() && project.founder?.skills?.length && project.founder.experience.trim() && project.founder.weeklyHours > 0 && project.founder.currency.trim() && project.founder.revenueGoal > 0 && project.founder.targetMarket.trim() && project.goals?.primary?.trim() && project.goals.priority.trim() && project.goals.timeframe.trim());
}

export function readHomeProject(): Project | null {
  const raw = window.localStorage.getItem(HOME_STORAGE_KEY);
  if (!raw) return null;
  try {
    const project = JSON.parse(raw) as Project;
    return homeIsComplete(project) ? project : null;
  } catch {
    return null;
  }
}

export function readExploreReactions(): ExploreReactions {
  const raw = window.localStorage.getItem(EXPLORE_REACTIONS_KEY);
  if (!raw) return {};
  try {
    const parsed = JSON.parse(raw) as ExploreReactionRecord | ExploreReactions;
    const reactions = "reactions" in parsed ? parsed.reactions : parsed;
    return validReactions(reactions) ? reactions : {};
  } catch {
    return {};
  }
}

export function saveExploreReactions(reactions: ExploreReactions, project?: Project) {
  const record: ExploreReactionRecord = { version: 1, updatedAt: new Date().toISOString(), reactions };
  window.localStorage.setItem(EXPLORE_REACTIONS_KEY, JSON.stringify(record));
  if (project && (project.stage === "home" || project.stage === "explore")) {
    window.localStorage.setItem(HOME_STORAGE_KEY, JSON.stringify({ ...project, version: 1, stage: "explore", updatedAt: record.updatedAt }));
  }
}
