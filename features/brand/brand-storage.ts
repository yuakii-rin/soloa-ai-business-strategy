import type { Project } from "@/types/project";
import type { BrandKit } from "./brand-types";

export const HOME_STORAGE_KEY = "soloa.project.v1";
export const PATH_STORAGE_KEY = "soloa.path.settings.v1";
export const BRAND_STORAGE_KEY = "soloa.brand.kit.v1";

export function readProject(): Project | null {
  const raw = window.localStorage.getItem(HOME_STORAGE_KEY);
  if (!raw) return null;
  try { return JSON.parse(raw) as Project; } catch { return null; }
}

export function isPathConfirmed(): boolean {
  const raw = window.localStorage.getItem(PATH_STORAGE_KEY);
  if (!raw) return false;
  try { return Boolean((JSON.parse(raw) as { confirmed?: boolean; selectedPath?: string }).confirmed); }
  catch { return false; }
}

export function readAlternativePath(): Project["path"]["type"] | null {
  const raw = window.localStorage.getItem(PATH_STORAGE_KEY);
  if (!raw) return null;
  try { return (JSON.parse(raw) as { alternativePath?: Project["path"]["type"] }).alternativePath ?? null; }
  catch { return null; }
}

export function readBrandKit(): BrandKit | null {
  const raw = window.localStorage.getItem(BRAND_STORAGE_KEY);
  if (!raw) return null;
  try {
    const kit = JSON.parse(raw) as Partial<BrandKit>;
    if (!kit.foundation || !kit.messaging || !kit.visualDirection || !kit.guide) return null;
    const updatedAt = kit.updatedAt || kit.lastUpdated || "";
    return { ...kit, version: 1, updatedAt, lastUpdated: updatedAt } as BrandKit;
  } catch { return null; }
}

export function isBrandKitComplete(kit: BrandKit): boolean {
  const textValues = [
    ...Object.values(kit.foundation),
    kit.messaging.brandStory,
    kit.messaging.valueProposition,
    kit.messaging.selectedTagline,
    kit.messaging.messagingPillars,
    kit.messaging.toneOfVoice,
    kit.messaging.wordsToUse,
    kit.messaging.wordsToAvoid,
    kit.messaging.homepageHeadline,
    kit.messaging.socialBio,
    kit.messaging.productDescription,
    ...kit.messaging.taglineDirections,
    ...Object.entries(kit.visualDirection).filter(([key]) => key !== "colors").map(([, value]) => String(value)),
    ...Object.values(kit.guide),
  ];
  const colorsComplete = kit.visualDirection.colors.length > 0 && kit.visualDirection.colors.every((color) => color.name.trim() && color.hex.trim() && color.usage.trim());
  return colorsComplete && textValues.every((value) => value.trim());
}

export function mergeBrandIntoProject(project: Project, kit: BrandKit): Project {
  return {
    ...project,
    updatedAt: kit.lastUpdated,
    stage: "brand",
    brand: {
      foundation: {
        positioning: kit.foundation.positioning,
        audience: kit.foundation.targetAudience,
        promise: kit.foundation.brandPromise,
        personality: kit.foundation.brandPersonality.split(/[；;\n]/).map((item) => item.trim()).filter(Boolean),
        tone: kit.messaging.toneOfVoice.split(/[；;\n]/).map((item) => item.trim()).filter(Boolean),
      },
      messaging: {
        story: kit.messaging.brandStory,
        valueProposition: kit.messaging.valueProposition,
        tagline: kit.messaging.selectedTagline || kit.messaging.taglineDirections[0],
        keywords: kit.messaging.wordsToUse.split(/[、,，]/).map((item) => item.trim()).filter(Boolean),
        avoidWords: kit.messaging.wordsToAvoid.split(/[、,，]/).map((item) => item.trim()).filter(Boolean),
      },
      visualDirection: {
        colorDirection: kit.visualDirection.colors.map((color) => `${color.name} ${color.hex}：${color.usage}`).join("；"),
        typography: [kit.visualDirection.typographyHeading, kit.visualDirection.typographyBody, kit.visualDirection.typographyAccent].join("；"),
        logoDirection: [kit.visualDirection.logoWordmark, kit.visualDirection.logoSymbol, kit.visualDirection.logoLockup].join("；"),
        photography: [kit.visualDirection.photographySubject, kit.visualDirection.photographyLighting, kit.visualDirection.photographyBackground, kit.visualDirection.photographyComposition, kit.visualDirection.photographyEditing, kit.visualDirection.photographyAvoid].join("；"),
        layout: `${kit.visualDirection.layoutPrinciples}；${kit.visualDirection.socialLookAndFeel}`,
      },
    },
  };
}

export function saveBrandKit(project: Project, kit: BrandKit): Project {
  const updatedAt = kit.updatedAt || kit.lastUpdated || new Date().toISOString();
  const savedKit = { ...kit, version: 1 as const, updatedAt, lastUpdated: updatedAt };
  window.localStorage.setItem(BRAND_STORAGE_KEY, JSON.stringify(savedKit));
  const savedProject = mergeBrandIntoProject(project, savedKit);
  window.localStorage.setItem(HOME_STORAGE_KEY, JSON.stringify(savedProject));
  return savedProject;
}
