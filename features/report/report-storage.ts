import type { Project } from "@/types/project";
import type { BrandKit } from "@/features/brand/brand-types";
import type { LaunchDraft } from "@/features/launch/launch-types";
import type { PathSettings } from "@/features/path/path-storage";

export type ReportData = { project: Project | null; reactions: Record<string, string>; path: PathSettings | null; brand: BrandKit | null; launch: LaunchDraft | null };
let cachedReport: ReportData | null = null;

function read<T>(key: string): T | null {
  try { const raw = window.localStorage.getItem(key); return raw ? JSON.parse(raw) as T : null; } catch { return null; }
}

export function readReportData(): ReportData {
  if (cachedReport) return cachedReport;
  const reactionRecord = read<{ reactions?: Record<string, string> } | Record<string, string>>("soloa.explore.reactions.v1");
  const reactions: Record<string, string> = reactionRecord && typeof reactionRecord.reactions === "object"
    ? reactionRecord.reactions
    : (reactionRecord as Record<string, string> | null) ?? {};
  cachedReport = { project: read<Project>("soloa.project.v1"), reactions, path: read<PathSettings>("soloa.path.settings.v1"), brand: read<BrandKit>("soloa.brand.kit.v1"), launch: read<LaunchDraft>("soloa.launch.plan.v1") };
  return cachedReport;
}
