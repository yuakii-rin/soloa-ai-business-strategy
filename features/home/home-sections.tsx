import type { Dispatch, SetStateAction } from "react";
import { Badge, Checkbox, Input, ProgressIndicator, Section, SectionHeader, Textarea } from "@/components/ui";
import type { Project } from "@/types/project";
import type { HomeUiState } from "./project-storage";
import { isReadyForExplore } from "./project-storage";
import styles from "./home.module.css";
import { HomeCard, HomeHero } from "./home-visuals";

type ProjectProps = { project: Project; setProject: Dispatch<SetStateAction<Project>> };
type HomeUiProps = { homeUi: HomeUiState; setHomeUi: Dispatch<SetStateAction<HomeUiState>> };
type Choice = { label: string; value: string; description?: string; numericValue?: number };

const BUILD_TYPES: Choice[] = [
  { label: "Physical Products｜实体产品", value: "Physical Products" },
  { label: "Digital Products｜数字产品", value: "Digital Products" },
  { label: "Services｜服务", value: "Services" },
  { label: "Content｜内容", value: "Content" },
  { label: "Community｜社群", value: "Community" },
  { label: "Not Sure Yet｜暂时不确定", value: "Not Sure Yet" },
];

const SKILLS = [
  "Making / Craft｜手作与制作", "Content｜内容创作", "Design｜设计", "Marketing｜营销", "Sales｜销售",
  "Teaching｜教学", "Technology｜技术", "Community｜社群运营", "Other｜其他",
];

const HOURS: Choice[] = [
  { label: "Under 5 hours｜每周少于 5 小时", value: "3", numericValue: 3 },
  { label: "5–10 hours｜每周 5–10 小时", value: "8", numericValue: 8 },
  { label: "10–20 hours｜每周 10–20 小时", value: "15", numericValue: 15 },
  { label: "20+ hours｜每周 20 小时以上", value: "20", numericValue: 20 },
];

const BUDGETS: Choice[] = [
  { label: "Under CNY 500｜500 元以内", value: "499", numericValue: 499 },
  { label: "CNY 500–2,000｜500–2,000 元", value: "2000", numericValue: 2000 },
  { label: "CNY 2,000–5,000｜2,000–5,000 元", value: "5000", numericValue: 5000 },
  { label: "CNY 5,000+｜5,000 元以上", value: "5001", numericValue: 5001 },
  { label: "Flexible｜可以灵活调整", value: "-1", numericValue: -1 },
];

const GOALS = ["Test an idea｜验证想法", "Build side income｜建立副业收入", "Replace current income｜逐步替代主业收入", "Build a personal brand｜建立个人品牌", "Grow an audience｜积累用户", "Not sure yet｜暂时不确定"];
const MARKETS = ["China｜中国市场", "International｜海外市场", "Both｜国内与海外", "Not sure yet｜暂时不确定"];

function ChoiceChips({ label, helper, choices, value, values, onChange, multi = false }: { label: string; helper: string; choices: Choice[]; value?: string | number; values?: string[]; onChange: (value: string, numericValue?: number) => void; multi?: boolean }) {
  return (
    <fieldset className={styles.choiceFieldset}>
      <legend>{label}</legend>
      <p>{helper}</p>
      <div className={styles.chipGrid}>
        {choices.map((choice) => {
          const selected = multi ? values?.includes(choice.value) : String(value) === choice.value;
          return <button aria-pressed={selected} className={styles.choiceChip} key={choice.value} onClick={() => onChange(choice.value, choice.numericValue)} type="button">{choice.label}</button>;
        })}
      </div>
    </fieldset>
  );
}

export function WelcomeSection() {
  return <Section><HomeHero className={styles.welcomeCopy}><h1 className={styles.title}>Shape your starting point.</h1><p className={styles.introduction}>用几个快捷选择整理想法、资源与目标，约 2–3 分钟完成。</p></HomeHero></Section>;
}

export function IdeaSection({ project, setProject, homeUi, setHomeUi }: ProjectProps & HomeUiProps) {
  const updateIdea = (field: keyof Project["businessIdea"], value: string) => setProject((current) => ({ ...current, businessIdea: { ...current.businessIdea, [field]: value } }));
  return <Section>
    <SectionHeader title="Idea" description="先写下最简单的版本，其他细节都可以稍后补充。" />
    <div className={styles.singleColumn}>
      <Textarea id="idea-summary" label="Idea Summary" helperText="必填。用一两句话说明你想做什么，可能服务谁。" required rows={4} value={project.businessIdea.summary} onChange={(event) => updateIdea("summary", event.target.value)} />
      <ChoiceChips label="What do you want to build?" helper="选择最接近的类型；不确定也可以直接选最后一项。" choices={BUILD_TYPES} value={homeUi.buildType} onChange={(value) => setHomeUi((current) => ({ ...current, buildType: value }))} />
      <details className={styles.optionalDetails}><summary>Optional Details <span>可稍后补充</span></summary><div className={styles.optionalGrid}>
        <Input id="business-name" label="Business Name" helperText="还没有名字可以留空。" value={project.name} onChange={(event) => setProject((current) => ({ ...current, name: event.target.value }))} />
        <Input id="category" label="Category" helperText="例如 Education、Wellness 或 Handmade。" value={project.businessIdea.category} onChange={(event) => updateIdea("category", event.target.value)} />
        <Textarea id="problem" label="Detailed Problem" helperText="补充用户遇到的具体问题。" rows={3} value={project.businessIdea.problem} onChange={(event) => updateIdea("problem", event.target.value)} />
        <Textarea id="solution" label="Detailed Solution" helperText="补充你准备如何解决。" rows={3} value={project.businessIdea.solution} onChange={(event) => updateIdea("solution", event.target.value)} />
      </div></details>
    </div>
  </Section>;
}

export function ResourcesSection({ project, setProject }: ProjectProps) {
  const updateFounder = <K extends keyof Project["founder"]>(field: K, value: Project["founder"][K]) => setProject((current) => ({ ...current, founder: { ...current.founder, [field]: value } }));
  const toggleSkill = (skill: string) => updateFounder("skills", project.founder.skills.includes(skill) ? project.founder.skills.filter((item) => item !== skill) : [...project.founder.skills, skill]);
  const [customSkills, presetSkills] = project.founder.skills.reduce<[string[], string[]]>((all, skill) => { (SKILLS.includes(skill) ? all[1] : all[0]).push(skill); return all; }, [[], []]);
  return <Section>
    <SectionHeader title="Resources" description="用范围而不是精确数字，快速记录你现在能投入的资源。" />
    <div className={styles.singleColumn}>
      <ChoiceChips label="Skills" helper="可多选。选择已有能力，也可以添加自己的技能。" choices={SKILLS.map((value) => ({ label: value, value }))} values={presetSkills} onChange={toggleSkill} multi />
      <div className={styles.customSkillRow}><Input id="custom-skill" label="Custom Skills" helperText="用逗号分隔自定义技能。" value={customSkills.join(", ")} onChange={(event) => updateFounder("skills", [...presetSkills, ...event.target.value.split(/[,，]/).map((value) => value.trim()).filter(Boolean)])} /></div>
      <ChoiceChips label="Weekly Hours" helper="选择一个最接近、可以稳定投入的范围。" choices={HOURS} value={project.founder.weeklyHours} onChange={(_, numericValue) => updateFounder("weeklyHours", numericValue ?? 0)} />
      <ChoiceChips label="Starting Budget" helper="按第一次小规模测试可投入的预算选择。" choices={BUDGETS} value={project.founder.budget} onChange={(_, numericValue) => updateFounder("budget", numericValue ?? 0)} />
      <details className={styles.optionalDetails}><summary>Optional Details <span>Experience 可稍后补充</span></summary><div className={styles.optionalGrid}><Textarea id="experience" label="Experience" helperText="补充与你的想法相关的工作、项目或生活经验。" rows={4} value={project.founder.experience} onChange={(event) => updateFounder("experience", event.target.value)} /></div></details>
    </div>
  </Section>;
}

export function GoalSection({ project, setProject }: ProjectProps) {
  const updateGoal = (field: keyof Project["goals"], value: string) => setProject((current) => ({ ...current, goals: { ...current.goals, [field]: value } }));
  const selectedGoal = project.goals.primary || GOALS[0];
  const orderedGoals = [selectedGoal, ...GOALS.filter((goal) => goal !== selectedGoal)];
  const selectedMarket = project.founder.targetMarket || MARKETS[0];
  return <div className={styles.goalCanvas}>
    <HomeHero as="section" className={styles.goalHero}>
      <div className={styles.goalHeroTop}><span>GOAL · 目标</span><strong>04 / 06</strong></div>
      <div className={styles.goalHeroCopy}><p>选择此刻最值得推进的方向，让后续建议围绕同一个结果展开。</p><h1>{selectedGoal}</h1></div>
      <ProgressIndicator current={4} total={6} label="Goal progress" />
    </HomeHero>

    <section className={styles.goalChoices} aria-labelledby="primary-goal-title">
      <div className={styles.goalSectionHeading}><span>01</span><div><h2 id="primary-goal-title">Primary Goal</h2><p>先选一个主要结果，之后仍可回来调整。</p></div></div>
      <div className={styles.goalChoiceGrid}>
        {orderedGoals.map((goal, index) => <button aria-pressed={project.goals.primary === goal} className={`${styles.goalChoice} ${index === 0 ? styles.goalChoiceHero : index < 3 ? styles.goalChoiceMedium : styles.goalChoiceCompact}`} key={goal} onClick={() => updateGoal("primary", goal)} type="button"><span>{index === 0 ? "CURRENT FOCUS" : index < 3 ? "COMMON PATH" : "OTHER DIRECTION"}</span><strong>{goal}</strong>{index === 0 ? <small>Selected direction｜当前选择</small> : null}</button>)}
      </div>
    </section>

    <section className={styles.marketFeature} aria-labelledby="preferred-market-title">
      <div className={styles.marketHeading}><span>02</span><div><h2 id="preferred-market-title">Preferred Market</h2><p>优先服务哪个市场？这会影响渠道、价格与验证方式。</p></div></div>
      <div className={styles.marketStrip}>{MARKETS.map((market) => <button aria-pressed={selectedMarket === market} key={market} onClick={() => setProject((current) => ({ ...current, founder: { ...current.founder, targetMarket: market } }))} type="button"><span>{market}</span><small>{selectedMarket === market ? "Selected" : "Choose"}</small></button>)}</div>
    </section>

    <div className={styles.goalSupportingGrid}>
      <aside className={styles.goalWhy}><span>WHY THIS MATTERS</span><h2>一个清晰目标，会让每个取舍更容易。</h2><p>Soloa 会用它判断你应先验证需求、建立收入、积累受众，还是塑造个人品牌。</p></aside>
      <details className={styles.goalOptional}><summary><span><small>SUPPORTING DETAIL</small><strong>Optional details｜可选信息</strong></span><b>+</b></summary><div className={styles.optionalGrid}>
        <Input id="timeline" label="Timeline" helperText="例如 30 days、3 months。" value={project.goals.timeframe} onChange={(event) => updateGoal("timeframe", event.target.value)} />
        <Input id="revenue-goal" label="Revenue Goal" helperText="可填写精确收入目标，币种默认为 CNY。" min="0" type="number" value={project.founder.revenueGoal || ""} onChange={(event) => setProject((current) => ({ ...current, founder: { ...current.founder, revenueGoal: Number(event.target.value), currency: "CNY" } }))} />
      </div></details>
    </div>
  </div>;
}

const PREFERENCE_CHOICES = [
  { key: "noInventory", label: "No inventory｜不想囤货", description: "避免采购、储存与处理实体库存。" },
  { key: "showFace", label: "Comfortable on camera｜愿意出镜", description: "可以通过视频、直播或公开内容建立信任。" },
  { key: "contentCreation", label: "Create content regularly｜愿意持续做内容", description: "可以稳定发布文章、图片、音频或视频。" },
  { key: "digitalProducts", label: "Prefer digital products｜偏好数字产品", description: "倾向可重复交付、无需物流的产品。" },
  { key: "oneToOneService", label: "Offer one-to-one services｜可以提供一对一服务", description: "愿意直接为单个客户沟通与交付。" },
  { key: "internationalMarket", label: "Sell internationally｜希望面向海外", description: "愿意处理语言、支付与跨境交付差异。" },
  { key: "asyncWork", label: "Work asynchronously｜偏好非实时交付", description: "希望减少会议，以异步方式完成工作。" },
  { key: "simpleOperations", label: "Keep operations simple｜希望运营尽量简单", description: "优先选择工具少、流程短、维护成本低的方式。" },
] as const;

export function PreferencesSection({ project, setProject, homeUi, setHomeUi }: ProjectProps & HomeUiProps) {
  function checked(key: typeof PREFERENCE_CHOICES[number]["key"]) {
    if (key === "noInventory") return !project.founder.preferences.inventory;
    if (key === "asyncWork" || key === "simpleOperations") return homeUi[key];
    return project.founder.preferences[key];
  }
  function toggle(key: typeof PREFERENCE_CHOICES[number]["key"], value: boolean) {
    if (key === "asyncWork" || key === "simpleOperations") return setHomeUi((current) => ({ ...current, [key]: value }));
    setProject((current) => ({ ...current, founder: { ...current.founder, preferences: { ...current.founder.preferences, [key === "noInventory" ? "inventory" : key]: key === "noInventory" ? !value : value } } }));
  }
  return <Section><SectionHeader title="Preferences" description="选择适合你的工作方式。每项都可以随时回来修改。" /><div className={styles.preferenceGrid}>{PREFERENCE_CHOICES.map((choice) => <Checkbox checked={checked(choice.key)} description={choice.description} id={`preference-${choice.key}`} key={choice.key} label={choice.label} onChange={(event) => toggle(choice.key, event.target.checked)} />)}</div></Section>;
}

function displayHours(hours: number) { return HOURS.find((choice) => choice.numericValue === hours)?.label ?? (hours > 0 ? `${hours} hours｜每周 ${hours} 小时` : "Not selected｜未选择"); }
function displayBudget(budget: number) { return BUDGETS.find((choice) => choice.numericValue === budget)?.label ?? (budget > 0 ? `CNY ${budget}` : "Not selected｜未选择"); }

export function ReviewSection({ project, homeUi, onEdit }: { project: Project; homeUi: HomeUiState; onEdit: (step: number) => void }) {
  const ready = isReadyForExplore(project);
  const preferences = PREFERENCE_CHOICES.filter((choice) => {
    if (choice.key === "noInventory") return !project.founder.preferences.inventory;
    if (choice.key === "asyncWork" || choice.key === "simpleOperations") return homeUi[choice.key];
    return project.founder.preferences[choice.key];
  }).map((choice) => choice.label);
  const missing = [!project.name && "Business Name", !project.businessIdea.problem && "Detailed Problem", !project.businessIdea.solution && "Detailed Solution", !project.businessIdea.category && "Category", !project.founder.experience && "Experience", !project.goals.timeframe && "Timeline", !project.founder.revenueGoal && "Revenue Goal"].filter(Boolean) as string[];
  const rows = [
    ["Idea", project.businessIdea.summary || "Not provided", 1], ["Build Type", homeUi.buildType || "Not selected｜未选择", 1],
    ["Skills", project.founder.skills.join(" · ") || "Not selected｜未选择", 2], ["Time", displayHours(project.founder.weeklyHours), 2],
    ["Budget", displayBudget(project.founder.budget), 2], ["Goal", project.goals.primary || "Not selected｜未选择", 3],
    ["Market", project.founder.targetMarket || "Not selected｜未选择", 3], ["Key Preferences", preferences.join(" · ") || "None selected｜未选择", 4],
    ["Missing Optional Information", missing.length ? missing.join(" · ") : "None｜已完整", 1],
  ] as const;
  return <Section>
    <SectionHeader title="Founder Snapshot" description="快速确认必要信息。Readiness 只判断是否完成基础填写。" actions={<Badge variant={ready ? "success" : "warning"}>{ready ? "Ready" : "Incomplete"}</Badge>} />
    <dl className={styles.snapshot}>{rows.map(([label, value, editStep]) => <HomeCard className={styles.snapshotRow} key={label}><dt>{label}</dt><dd>{value}</dd><button type="button" onClick={() => onEdit(editStep)}>Edit</button></HomeCard>)}<HomeCard className={styles.snapshotRow}><dt>Readiness Status</dt><dd>{ready ? "Ready｜必要信息已完成" : "Incomplete｜请补充 Idea Summary、Skills、Time、Budget、Goal 与 Market"}</dd><button type="button" onClick={() => onEdit(1)}>Edit</button></HomeCard></dl>
  </Section>;
}
