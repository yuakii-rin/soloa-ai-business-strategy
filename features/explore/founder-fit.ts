import type { Project } from "@/types/project";

export function calculateFounderFit(
  project: Project,
  fit: { readonly skills: number; readonly time: number; readonly budget: number; readonly preferences: readonly string[] },
) {
  const skills = Math.min(10, project.founder.skills.length * fit.skills);
  const weeklyHours = Math.min(10, Math.round((project.founder.weeklyHours / 12) * 10 * (fit.time / 3)));
  const budget = Math.min(10, Math.round((project.founder.budget / 1500) * 10 * (fit.budget / 3)));
  const matchedPreferences = fit.preferences.filter(
    (key) => project.founder.preferences[key as keyof typeof project.founder.preferences],
  ).length;
  const preferences = fit.preferences.length ? Math.round((matchedPreferences / fit.preferences.length) * 10) : 5;
  return { skills, weeklyHours, budget, preferences };
}
