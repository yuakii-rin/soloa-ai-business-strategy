"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Button, InfoBox, PageContainer, ProgressIndicator } from "@/components/ui";
import type { Project } from "@/types/project";
import {
  BusinessIdeaSection,
  FounderProfileSection,
  GoalsSection,
  ReviewSection,
  WelcomeSection,
  WorkingStyleSection,
} from "./home-sections";
import { EMPTY_PROJECT, isReadyForExplore, restoreProject, saveProject } from "./project-storage";
import styles from "./home.module.css";

const STEP_TITLES = ["Welcome", "Business Idea", "Founder Profile", "Goals", "Working Style", "Review"];

export function HomeIntake() {
  const [step, setStep] = useState(0);
  const [project, setProject] = useState<Project>(EMPTY_PROJECT);
  const [restored, setRestored] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setProject(restoreProject());
      setRestored(true);
    }, 0);
    return () => window.clearTimeout(timeout);
  }, []);

  useEffect(() => {
    if (!restored) return;

    const timeout = window.setTimeout(() => saveProject(project), 150);
    return () => window.clearTimeout(timeout);
  }, [project, restored]);

  function showStep() {
    if (step === 0) return <WelcomeSection />;
    if (step === 1) return <BusinessIdeaSection project={project} setProject={setProject} />;
    if (step === 2) return <FounderProfileSection project={project} setProject={setProject} />;
    if (step === 3) return <GoalsSection project={project} setProject={setProject} />;
    if (step === 4) return <WorkingStyleSection project={project} setProject={setProject} />;
    return <ReviewSection project={project} />;
  }

  function canAdvance() {
    if (step === 1) return Boolean(project.businessIdea.summary.trim() && project.businessIdea.category.trim() && project.businessIdea.problem.trim() && project.businessIdea.solution.trim());
    if (step === 2) return Boolean(project.founder.skills.length && project.founder.experience.trim() && project.founder.weeklyHours > 0 && project.founder.revenueGoal > 0 && project.founder.targetMarket.trim());
    if (step === 3) return Boolean(project.goals.primary.trim() && project.goals.priority.trim() && project.goals.timeframe.trim());
    return true;
  }

  function nextStep() {
    if (!canAdvance()) {
      setError("请先完成本页所有必填字段，并确保数字大于 0。");
      return;
    }
    setError("");
    setStep((current) => current + 1);
  }

  return (
    <PageContainer>
      <div className={styles.pageHeader}>
        <div>
          <p className={styles.pageName}>Home</p>
          <p className={styles.pageDescription}>建立可被后续模块读取的 Founder Context。</p>
        </div>
        <div className={styles.progressArea}>
          <ProgressIndicator current={step + 1} total={STEP_TITLES.length} label={STEP_TITLES[step]} />
        </div>
      </div>

      <div className={styles.stepSurface}>{showStep()}</div>

      {error ? <InfoBox variant="danger" aria-live="polite">{error}</InfoBox> : null}

      <div className={styles.actions}>
        {step > 0 ? (
          <Button variant="secondary" onClick={() => setStep((current) => current - 1)}>
            Previous
          </Button>
        ) : <span />}
        {step < STEP_TITLES.length - 1 ? (
          <Button onClick={nextStep}>
            {step === 0 ? "Continue" : "Next"}
          </Button>
        ) : isReadyForExplore(project) ? (
          <Link className={styles.continueLink} href="/explore" onClick={() => saveProject(project)}>Continue to Explore</Link>
        ) : <Button disabled>Continue to Explore</Button>}
      </div>
      <p className={styles.saveStatus} aria-live="polite">
        {restored ? "Changes are saved locally." : "Restoring local project…"}
      </p>
    </PageContainer>
  );
}
