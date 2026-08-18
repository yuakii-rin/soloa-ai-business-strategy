import type { Project } from "@/types/project";
import { demoProject } from "../../data/demo/demo-project.ts";

export const HOME_STORAGE_KEY = "soloa.project.v1";
export const HOME_UI_STORAGE_KEY = "soloa.home.ui.v2";

export type HomeUiState = {
  step: number;
  buildType: string;
  asyncWork: boolean;
  simpleOperations: boolean;
};

export const EMPTY_HOME_UI: HomeUiState = { step: 0, buildType: "", asyncWork: false, simpleOperations: false };

export const EMPTY_PROJECT = {
  version: 1,
  id: "local-project",
  name: "",
  createdAt: "",
  updatedAt: "",
  stage: "home",
  founder: {
    name: "",
    experience: "",
    skills: [],
    weeklyHours: 0,
    budget: 0,
    currency: "CNY",
    revenueGoal: 0,
    targetMarket: "",
    preferences: {
      showFace: false,
      inventory: false,
      oneToOneService: false,
      contentCreation: false,
      digitalProducts: false,
      internationalMarket: false,
    },
  },
  businessIdea: {
    summary: "",
    category: "",
    problem: "",
    solution: "",
  },
  goals: {
    primary: "",
    timeframe: "",
    priority: "",
  },
  constraints: {
    time: [],
    budget: [],
    operations: [],
  },
  market: {
    overview: "",
    customerSegments: [],
    competitors: [],
    opportunities: [],
    risks: [],
    confidence: "low",
  },
  path: {
    type: "services",
    scores: {
      Demand: 0,
      StartupCost: 0,
      TimeRequired: 0,
      ProfitPotential: 0,
      Scalability: 0,
      FounderFit: 0,
      SpeedToTest: 0,
      OperationalComplexity: 0,
      Risk: 0,
    },
    recommendation: "",
    pricing: "",
    validationQuestions: [],
  },
  brand: {
    foundation: {
      positioning: "",
      audience: "",
      promise: "",
      personality: [],
      tone: [],
    },
    messaging: {
      story: "",
      valueProposition: "",
      tagline: "",
      keywords: [],
      avoidWords: [],
    },
    visualDirection: {
      colorDirection: "",
      typography: "",
      logoDirection: "",
      photography: "",
      layout: "",
    },
  },
  launch: {
    plan: {
      offer: "",
      pricing: "",
      channels: [],
      timeline: [],
    },
    validation: {
      successMetrics: [],
      continueCriteria: [],
      adjustCriteria: [],
      stopCriteria: [],
    },
  },
} satisfies Project;

export const DEMO_PROJECT: Project = { ...demoProject, stage: "home" };

export const DEMO_HOME_UI: HomeUiState = { step: 5, buildType: "Digital Products", asyncWork: true, simpleOperations: true };

export function initializeDemoProject(): Project {
  for (const key of [
    HOME_STORAGE_KEY,
    "soloa.explore.reactions.v1",
    "soloa.path.settings.v1",
    "soloa.brand.kit.v1",
    "soloa.launch.plan.v1",
  ]) {
    window.localStorage.removeItem(key);
  }

  return saveProject(DEMO_PROJECT);
}

export function restoreHomeUi(): HomeUiState {
  const raw = window.localStorage.getItem(HOME_UI_STORAGE_KEY);
  if (!raw) return EMPTY_HOME_UI;
  try {
    const value = JSON.parse(raw) as Partial<HomeUiState>;
    return {
      step: Number.isInteger(value.step) ? Math.min(5, Math.max(0, value.step as number)) : 0,
      buildType: typeof value.buildType === "string" ? value.buildType : "",
      asyncWork: value.asyncWork === true,
      simpleOperations: value.simpleOperations === true,
    };
  } catch { return EMPTY_HOME_UI; }
}

export function saveHomeUi(value: HomeUiState) {
  window.localStorage.setItem(HOME_UI_STORAGE_KEY, JSON.stringify(value));
}

export function restoreProject() {
  const stored = window.localStorage.getItem(HOME_STORAGE_KEY);

  if (!stored) return EMPTY_PROJECT;

  try {
    const project = JSON.parse(stored) as Partial<Project>;
    if (!project.businessIdea || !project.founder || !project.goals || !project.constraints || !project.market || !project.path || !project.brand || !project.launch) return EMPTY_PROJECT;
    return {
      ...EMPTY_PROJECT,
      ...project,
      version: 1,
      founder: {
        ...EMPTY_PROJECT.founder,
        ...project.founder,
        preferences: { ...EMPTY_PROJECT.founder.preferences, ...project.founder.preferences },
      },
      businessIdea: { ...EMPTY_PROJECT.businessIdea, ...project.businessIdea },
      goals: { ...EMPTY_PROJECT.goals, ...project.goals },
    } as Project;
  } catch {
    return EMPTY_PROJECT;
  }
}

export function saveProject(project: Project) {
  const now = new Date().toISOString();
  const previous = readStoredProject();
  const upstreamChanged = !previous || upstreamFingerprint(previous) !== upstreamFingerprint(project);
  const saved = {
    ...project,
    version: 1 as const,
    createdAt: project.createdAt || now,
    updatedAt: now,
    stage: upstreamChanged ? "home" as const : project.stage,
    constraints: buildConstraints(project),
  };

  window.localStorage.setItem(HOME_STORAGE_KEY, JSON.stringify(saved));
  if (upstreamChanged) invalidateDownstreamProgress();
  return saved;
}

function readStoredProject(): Project | null {
  const raw = window.localStorage.getItem(HOME_STORAGE_KEY);
  if (!raw) return null;
  try { return JSON.parse(raw) as Project; } catch { return null; }
}

function upstreamFingerprint(project: Project) {
  return JSON.stringify({ name: project.name, founder: project.founder, businessIdea: project.businessIdea, goals: project.goals });
}

function invalidateDownstreamProgress() {
  const records: Array<[string, (value: Record<string, unknown>) => Record<string, unknown>]> = [
    ["soloa.path.settings.v1", (value) => ({ ...value, confirmed: false })],
    ["soloa.brand.kit.v1", (value) => ({ ...value, ready: false })],
    ["soloa.launch.plan.v1", (value) => ({ ...value, validation: { ...(value.validation as Record<string, unknown> | undefined), decision: "revision" } })],
  ];
  for (const [key, invalidate] of records) {
    const raw = window.localStorage.getItem(key);
    if (!raw) continue;
    try {
      const value = JSON.parse(raw) as Record<string, unknown>;
      window.localStorage.setItem(key, JSON.stringify({ ...invalidate(value), updatedAt: new Date().toISOString() }));
    } catch { /* Malformed downstream records already fail closed in their readers. */ }
  }
}

export function buildConstraints(project: Project) {
  const time = project.founder.weeklyHours > 0
    ? [`每周可投入 ${project.founder.weeklyHours} 小时`]
    : [];
  const budget = project.founder.budget > 0
    ? [`启动预算 ${project.founder.currency} ${project.founder.budget}`]
    : [];
  const operations = [
    !project.founder.preferences.showFace ? "不出镜" : "",
    !project.founder.preferences.inventory ? "不管理库存" : "",
    !project.founder.preferences.oneToOneService ? "不提供一对一服务" : "",
    !project.founder.preferences.contentCreation ? "不持续创作内容" : "",
    !project.founder.preferences.digitalProducts ? "暂不做数字产品" : "",
    !project.founder.preferences.internationalMarket ? "暂不进入国际市场" : "",
  ].filter(Boolean);

  return { time, budget, operations };
}

export function isReadyForExplore(project: Project) {
  return Boolean(
    project.businessIdea.summary.trim() &&
      project.founder.skills.length &&
      project.founder.weeklyHours > 0 &&
      project.founder.currency.trim() &&
      project.founder.budget !== 0 &&
      project.founder.targetMarket.trim() &&
      project.goals.primary.trim(),
  );
}
