"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Button, InfoBox, ProgressIndicator } from "@/components/ui";
import type { Project } from "@/types/project";
import {
  GoalSection,
  IdeaSection,
  PreferencesSection,
  ResourcesSection,
  ReviewSection,
  WelcomeSection,
} from "./home-sections";
import {
  DEMO_HOME_UI,
  EMPTY_HOME_UI,
  EMPTY_PROJECT,
  type HomeUiState,
  initializeDemoProject,
  isReadyForExplore,
  restoreHomeUi,
  restoreProject,
  saveHomeUi,
  saveProject,
} from "./project-storage";
import styles from "./home.module.css";
import { HomeLayout } from "./home-visuals";

const STEP_TITLES = ["Welcome", "Idea", "Resources", "Goal", "Preferences", "Review"];

export function HomeIntake() {
  const [step, setStep] = useState(0);
  const [project, setProject] = useState<Project>(EMPTY_PROJECT);
  const [homeUi, setHomeUi] = useState<HomeUiState>(EMPTY_HOME_UI);
  const [restored, setRestored] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      const restoredUi = restoreHomeUi();
      setProject(restoreProject());
      setHomeUi(restoredUi);
      setStep(restoredUi.step);
      setRestored(true);
    }, 0);
    return () => window.clearTimeout(timeout);
  }, []);

  useEffect(() => {
    if (!restored) return;
    const timeout = window.setTimeout(() => {
      saveProject(project);
      saveHomeUi({ ...homeUi, step });
    }, 150);
    return () => window.clearTimeout(timeout);
  }, [project, homeUi, step, restored]);

  useEffect(() => {
    document.body.classList.toggle("goal-step-active", step === 3);
    const styleId = "goal-step-theme";
    let themeStyle = document.getElementById(styleId) as HTMLStyleElement | null;

    if (step === 3 && !themeStyle) {
      themeStyle = document.createElement("style");
      themeStyle.id = styleId;
      themeStyle.textContent = `
        body.goal-step-active,
        body.goal-step-active .workspace,
        body.goal-step-active .main-content { background: #0b0c0a; }
        body.goal-step-active .sidebar { border-right-color: #4a4d46; background: #0b0c0a; color: #f4f0e4; }
        body.goal-step-active .sidebar .wordmark { color: #f4f0e4; }
        body.goal-step-active .sidebar-nav { border-top-color: #4a4d46; }
        body.goal-step-active .nav-link { border-bottom-color: #30322e; color: #a5a79f; }
        body.goal-step-active .nav-link[aria-current="page"] { border-color: #f4f0e4; background: #c9dce0; color: #151612; }
        body.goal-step-active .sidebar-footer { border-top-color: #30322e; color: #777a72; }
        body.goal-step-active .mobile-header { border-bottom-color: #4a4d46; background: #0b0c0a; }
        body.goal-step-active .mobile-header .wordmark { color: #f4f0e4; }
        body.goal-step-active .mobile-module-menu > summary { border-color: #f4f0e4; background: #151612; color: #f4f0e4; }
        body.goal-step-active .mobile-module-menu > summary strong,
        body.goal-step-active .mobile-module-menu > summary small,
        body.goal-step-active .mobile-module-menu > summary b { color: #f4f0e4; }
        body.goal-step-active [class*="progressHeader"] { color: #f4f0e4; }
        body.goal-step-active [class*="progressTrack"] { border-color: #f4f0e4; background: transparent; }
        body.goal-step-active [class*="progressFill"] { background: #ff5a1f; }
      `;
      document.head.appendChild(themeStyle);
    }

    if (step !== 3) themeStyle?.remove();
    return () => {
      document.body.classList.remove("goal-step-active");
      document.getElementById(styleId)?.remove();
    };
  }, [step]);

  function showStep() {
    if (step === 0) return <WelcomeSection />;
    if (step === 1) return <IdeaSection project={project} setProject={setProject} homeUi={homeUi} setHomeUi={setHomeUi} />;
    if (step === 2) return <ResourcesSection project={project} setProject={setProject} />;
    if (step === 3) return <GoalSection project={project} setProject={setProject} />;
    if (step === 4) return <PreferencesSection project={project} setProject={setProject} homeUi={homeUi} setHomeUi={setHomeUi} />;
    return <ReviewSection project={project} homeUi={homeUi} onEdit={setStep} />;
  }

  function useDemoAnswers() {
    setProject(initializeDemoProject());
    setHomeUi(DEMO_HOME_UI);
    setStep(5);
    setError("");
  }

  function continueStep() {
    if (step === 1 && !project.businessIdea.summary.trim()) {
      setError("请先填写 Idea Summary；这是唯一必须填写的长文本。");
      return;
    }
    setError("");
    setStep((current) => Math.min(5, current + 1));
  }

  function skipStep() {
    setError("");
    setStep((current) => Math.min(5, current + 1));
  }

  function saveAndExit() {
    saveProject(project);
    saveHomeUi({ ...homeUi, step });
    setError("已保存。你可以关闭页面，回来后会从当前步骤继续。");
  }

  return (
    <HomeLayout>
      <div className={`${styles.pageHeader} ${step === 3 ? styles.goalPageHeader : ""}`}>
        <div>
          <p className={styles.pageName}>Home</p>
          <p className={styles.pageDescription}>用 2–3 分钟完成基础创业信息。</p>
        </div>
        <div className={styles.progressArea}>
          <ProgressIndicator current={step + 1} total={STEP_TITLES.length} label={STEP_TITLES[step]} />
        </div>
      </div>

      <div className={`${styles.stepSurface} ${step === 3 ? styles.goalStepSurface : ""}`}>{showStep()}</div>

      {error ? <InfoBox variant={error.startsWith("已保存") ? "success" : "danger"} aria-live="polite">{error}</InfoBox> : null}

      <div className={`${styles.actions} ${step === 3 ? styles.goalActions : ""}`}>
        <div className={`${styles.actionGroup} ${step === 3 ? styles.goalBackGroup : ""}`}>
          {step > 0 ? <Button variant="secondary" onClick={() => { setError(""); setStep((current) => current - 1); }}>Back</Button> : null}
          {step > 0 && step < 5 ? <Button variant="ghost" onClick={skipStep}>Skip for now</Button> : null}
        </div>
        <div className={`${styles.actionGroup} ${step === 3 ? styles.goalPrimaryGroup : ""}`}>
          <Button variant="ghost" onClick={saveAndExit}>Save and exit</Button>
          {step === 0 ? <Button variant="secondary" onClick={useDemoAnswers}>Use Demo Answers</Button> : null}
          {step < 5 ? <Button onClick={continueStep}>{step === 0 ? "Start" : "Continue"}</Button> : isReadyForExplore(project) ? (
            <Link className={styles.continueLink} href="/explore" onClick={() => { saveProject(project); saveHomeUi({ ...homeUi, step: 5 }); }}>Continue to Explore</Link>
          ) : <Button disabled>Continue to Explore</Button>}
        </div>
      </div>
      <p className={styles.saveStatus} aria-live="polite">{restored ? "Changes are saved locally." : "Restoring local project…"}</p>
    </HomeLayout>
  );
}
