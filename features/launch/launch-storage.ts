import type { Project } from "../../types/project.ts";
import type { LaunchDraft } from "./launch-types.ts";

export const HOME_STORAGE_KEY = "soloa.project.v1";
export const PATH_STORAGE_KEY = "soloa.path.settings.v1";
export const BRAND_STORAGE_KEY = "soloa.brand.kit.v1";
export const LAUNCH_STORAGE_KEY = "soloa.launch.plan.v1";

export function parseLaunchDraft(raw: string | null): LaunchDraft | null {
  if (!raw) return null;
  try {
    const draft = JSON.parse(raw) as LaunchDraft;
    if (!draft.firstOffer || !draft.pricing || !draft.channels || !Array.isArray(draft.plan) || !draft.validation) return null;
    const updatedAt = draft.updatedAt || draft.lastUpdated || "";
    return { ...draft, version: 1, updatedAt, lastUpdated: updatedAt };
  } catch {
    return null;
  }
}

export function readLaunchContext() {
  const projectRaw = window.localStorage.getItem(HOME_STORAGE_KEY);
  const pathRaw = window.localStorage.getItem(PATH_STORAGE_KEY);
  const brandRaw = window.localStorage.getItem(BRAND_STORAGE_KEY);
  let project: Project | null = null;
  let pathConfirmed = false;
  let alternativePath: Project["path"]["type"] | null = null;
  let mainRisk = "";
  let brandReady = false;

  try { project = projectRaw ? JSON.parse(projectRaw) as Project : null; } catch { project = null; }
  try {
    const path = pathRaw ? JSON.parse(pathRaw) as { confirmed?: boolean; alternativePath?: Project["path"]["type"]; notYetChoices?: string[] } : null;
    pathConfirmed = Boolean(path?.confirmed);
    alternativePath = path?.alternativePath ?? null;
    mainRisk = project?.market.risks[0] || "";
  } catch { pathConfirmed = false; }
  try { brandReady = Boolean(brandRaw && (JSON.parse(brandRaw) as { ready?: boolean }).ready); } catch { brandReady = false; }

  return { project, pathConfirmed, alternativePath, mainRisk, brandReady, draft: parseLaunchDraft(window.localStorage.getItem(LAUNCH_STORAGE_KEY)) };
}

function filled(value: string | string[]) {
  return Array.isArray(value) ? value.length > 0 && value.every((item) => item.trim()) : Boolean(value.trim());
}

export function getLaunchReadiness(draft: LaunchDraft, pathConfirmed: boolean, brandReady: boolean) {
  const offer = draft.firstOffer;
  const pricing = draft.pricing;
  const validation = draft.validation;
  const checks = [
    { label: "Path confirmed", complete: pathConfirmed },
    { label: "Brand ready", complete: brandReady },
    { label: "First Offer complete", complete: [offer.offerName, offer.offerType, offer.targetCustomer, offer.coreValue, offer.included, offer.excluded, offer.minimumViableScope, offer.deliveryMethod, offer.estimatedSetupTime, offer.estimatedWeeklyDeliveryTime].every(filled) },
    { label: "Pricing complete", complete: [pricing.currency, pricing.estimatedTotalCost, pricing.pricingLogic, pricing.recommendedRange, pricing.minimumViablePrice, pricing.marginEstimate, pricing.pricingAssumptions].every(filled) },
    { label: "Primary Channel selected", complete: filled(draft.channels.primaryChannel) },
    { label: "Validation criteria complete", complete: [validation.keyAssumptions, validation.validationQuestions, validation.successMetrics, validation.successSignal, validation.adjustSignal, validation.stopSignal, validation.continueCriteria, validation.adjustCriteria, validation.stopCriteria, validation.reviewDate, validation.nextDecision].every(filled) },
  ];
  const completed = checks.filter((check) => check.complete).length;
  const canConfirm = completed === checks.length;
  return { checks, completed, canConfirm, readyToLaunch: canConfirm && validation.decision === "ready" };
}

export function mergeLaunchIntoProject(project: Project, draft: LaunchDraft): Project {
  return {
    ...project,
    stage: "launch",
    updatedAt: draft.lastUpdated,
    launch: {
      plan: {
        offer: draft.firstOffer.offerName,
        pricing: draft.pricing.recommendedRange,
        channels: [draft.channels.primaryChannel, draft.channels.secondaryChannel].filter(Boolean),
        timeline: draft.plan.map((week) => `${week.title} — ${week.phase}: ${week.expectedOutput}`),
      },
      validation: {
        successMetrics: draft.validation.successMetrics,
        continueCriteria: draft.validation.continueCriteria,
        adjustCriteria: draft.validation.adjustCriteria,
        stopCriteria: draft.validation.stopCriteria,
      },
    },
  };
}

export function saveLaunchDraft(project: Project, draft: LaunchDraft) {
  const updatedAt = new Date().toISOString();
  const savedDraft = { ...draft, version: 1 as const, updatedAt, lastUpdated: updatedAt };
  const savedProject = mergeLaunchIntoProject(project, savedDraft);
  window.localStorage.setItem(LAUNCH_STORAGE_KEY, JSON.stringify(savedDraft));
  window.localStorage.setItem(HOME_STORAGE_KEY, JSON.stringify(savedProject));
  return { draft: savedDraft, project: savedProject };
}
