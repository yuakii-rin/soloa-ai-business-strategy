import type { Dispatch, SetStateAction } from "react";
import {
  Badge,
  Card,
  Checkbox,
  InfoBox,
  Input,
  RadioGroup,
  Section,
  SectionHeader,
  Select,
  Switch,
  Textarea,
} from "@/components/ui";
import type { Project } from "@/types/project";
import { buildConstraints, isReadyForExplore } from "./project-storage";
import styles from "./home.module.css";

export function WelcomeSection() {
  return (
    <Section>
      <div className={styles.welcomeCopy}>
        <h1 className={styles.title}>Build your founder context.</h1>
        <p className={styles.introduction}>
          用几分钟整理你的创业想法、能力与现实条件。这里不会评价你的想法，只会建立后续模块需要读取的基础信息。
        </p>
      </div>
      <InfoBox title="Local first">
        你的项目会保存在当前浏览器中。清除浏览器数据可能会移除这份记录。
      </InfoBox>
    </Section>
  );
}

export function BusinessIdeaSection({
  project,
  setProject,
}: {
  project: Project;
  setProject: Dispatch<SetStateAction<Project>>;
}) {
  function updateIdea(field: keyof Project["businessIdea"], value: string) {
    setProject((current) => ({
      ...current,
      businessIdea: { ...current.businessIdea, [field]: value },
    }));
  }

  return (
    <Section>
      <SectionHeader
        title="Business Idea"
        description="先写下当前版本，不需要一次想得完整。后续可以随时回来修改。"
      />
      <div className={styles.formGrid}>
        <Input
          id="business-name"
          label="Business Name (Optional)"
          helperText="如果还没有名称，可以留空。"
          value={project.name}
          onChange={(event) => setProject((current) => ({ ...current, name: event.target.value }))}
        />
        <Input
          id="category"
          label="Category"
          helperText="例如 Education、Services 或 Handmade Products。"
          value={project.businessIdea.category}
          onChange={(event) => updateIdea("category", event.target.value)}
        />
        <div className={styles.fullWidth}>
          <Textarea
            id="idea-summary"
            label="Idea Summary"
            helperText="用两三句话描述你想做什么，以及可能服务谁。"
            required
            value={project.businessIdea.summary}
            onChange={(event) => updateIdea("summary", event.target.value)}
          />
        </div>
        <Textarea
          id="problem"
          label="Problem"
          helperText="用户正在遇到什么具体问题？"
          required
          value={project.businessIdea.problem}
          onChange={(event) => updateIdea("problem", event.target.value)}
        />
        <Textarea
          id="solution"
          label="Solution"
          helperText="你准备如何解决这个问题？"
          required
          value={project.businessIdea.solution}
          onChange={(event) => updateIdea("solution", event.target.value)}
        />
      </div>
    </Section>
  );
}

export function FounderProfileSection({
  project,
  setProject,
}: {
  project: Project;
  setProject: Dispatch<SetStateAction<Project>>;
}) {
  function updateFounder(field: keyof Project["founder"], value: string | number | string[]) {
    setProject((current) => ({
      ...current,
      founder: { ...current.founder, [field]: value },
    }));
  }

  return (
    <Section>
      <SectionHeader
        title="Founder Profile"
        description="记录你已经具备的能力，以及当前可以投入的时间和资金。"
      />
      <div className={styles.formGrid}>
        <div className={styles.fullWidth}>
          <Input
            id="skills"
            label="Skills"
            helperText="用逗号分隔，例如 Writing, Sales, Photography。"
            required
            value={project.founder.skills.join(", ")}
            onChange={(event) => updateFounder(
              "skills",
              event.target.value.split(/[,，]/).map((skill) => skill.trim()).filter(Boolean),
            )}
          />
        </div>
        <div className={styles.fullWidth}>
          <Textarea
            id="experience"
            label="Experience"
            helperText="描述与你的想法相关的工作、项目或生活经验。"
            required
            value={project.founder.experience}
            onChange={(event) => updateFounder("experience", event.target.value)}
          />
        </div>
        <Input
          id="weekly-hours"
          label="Weekly Hours"
          helperText="每周可以稳定投入多少小时？"
          min="0"
          required
          type="number"
          value={project.founder.weeklyHours || ""}
          onChange={(event) => updateFounder("weeklyHours", Number(event.target.value))}
        />
        <Input
          id="budget"
          label="Budget"
          helperText="第一次测试最多可以投入多少？"
          min="0"
          type="number"
          value={project.founder.budget || ""}
          onChange={(event) => updateFounder("budget", Number(event.target.value))}
        />
        <Select
          id="currency"
          label="Currency"
          helperText="预算与收入目标使用同一币种。"
          options={[
            { label: "CNY — 人民币", value: "CNY" },
            { label: "USD — US Dollar", value: "USD" },
            { label: "EUR — Euro", value: "EUR" },
            { label: "GBP — Pound Sterling", value: "GBP" },
            { label: "JPY — Japanese Yen", value: "JPY" },
          ]}
          value={project.founder.currency}
          onChange={(event) => updateFounder("currency", event.target.value)}
        />
        <Input
          id="revenue-goal"
          label="Revenue Goal"
          helperText="希望在预期时间内达到的收入金额。"
          min="0"
          required
          type="number"
          value={project.founder.revenueGoal || ""}
          onChange={(event) => updateFounder("revenueGoal", Number(event.target.value))}
        />
        <div className={styles.fullWidth}>
          <Input
            id="target-market"
            label="Target Market"
            helperText="描述你希望服务的人群或市场范围。"
            required
            value={project.founder.targetMarket}
            onChange={(event) => updateFounder("targetMarket", event.target.value)}
          />
        </div>
      </div>
    </Section>
  );
}

export function GoalsSection({
  project,
  setProject,
}: {
  project: Project;
  setProject: Dispatch<SetStateAction<Project>>;
}) {
  function updateGoal(field: keyof Project["goals"], value: string) {
    setProject((current) => ({ ...current, goals: { ...current.goals, [field]: value } }));
  }

  return (
    <Section>
      <SectionHeader
        title="Goals"
        description="明确这次项目最重要的结果，以及你希望用多长时间推进。"
      />
      <div className={styles.formGrid}>
        <div className={styles.fullWidth}>
          <Textarea
            id="primary-goal"
            label="Primary Goal"
            helperText="写下当前阶段最希望完成的一件事。"
            required
            value={project.goals.primary}
            onChange={(event) => updateGoal("primary", event.target.value)}
          />
        </div>
        <RadioGroup
          name="priority"
          label="Priority"
          description="如果只能优先满足一个条件，你会选择什么？"
          options={[
            { label: "Speed", value: "Speed", description: "尽快开始测试。" },
            { label: "Low Cost", value: "Low Cost", description: "尽量减少现金投入。" },
            { label: "Income", value: "Income", description: "优先建立收入可能性。" },
            { label: "Flexibility", value: "Flexibility", description: "保持时间与工作方式弹性。" },
          ]}
          value={project.goals.priority}
          onValueChange={(value) => updateGoal("priority", value)}
        />
        <Select
          id="expected-timeline"
          label="Expected Timeline"
          helperText="选择一个现实的初始推进周期。"
          placeholder="Select timeline"
          options={[
            { label: "30 days", value: "30 days" },
            { label: "3 months", value: "3 months" },
            { label: "6 months", value: "6 months" },
            { label: "12 months", value: "12 months" },
          ]}
          value={project.goals.timeframe}
          onChange={(event) => updateGoal("timeframe", event.target.value)}
        />
      </div>
    </Section>
  );
}

export function WorkingStyleSection({
  project,
  setProject,
}: {
  project: Project;
  setProject: Dispatch<SetStateAction<Project>>;
}) {
  function updatePreference(field: keyof Project["founder"]["preferences"], value: boolean) {
    setProject((current) => ({
      ...current,
      founder: {
        ...current.founder,
        preferences: { ...current.founder.preferences, [field]: value },
      },
    }));
  }

  const preferences = project.founder.preferences;

  return (
    <Section>
      <SectionHeader
        title="Working Style"
        description="选择你愿意长期支持的工作方式。没有更好的答案，只有更适合你的现实选择。"
      />
      <div className={styles.preferenceList}>
        <Switch
          checked={preferences.showFace}
          label="Show Face"
          description="愿意在视频、直播或公开内容中出镜。"
          onCheckedChange={(value) => updatePreference("showFace", value)}
        />
        <RadioGroup
          name="inventory"
          label="Inventory"
          description="你是否愿意采购、储存和管理实体库存？"
          options={[
            { label: "Yes", value: "yes", description: "可以接受库存管理。" },
            { label: "No", value: "no", description: "希望避免库存。" },
          ]}
          value={preferences.inventory ? "yes" : "no"}
          onValueChange={(value) => updatePreference("inventory", value === "yes")}
        />
        <Checkbox
          checked={preferences.oneToOneService}
          id="one-to-one-service"
          label="One-to-one Service"
          description="愿意直接为单个客户提供服务。"
          onChange={(event) => updatePreference("oneToOneService", event.target.checked)}
        />
        <Checkbox
          checked={preferences.contentCreation}
          id="content-creation"
          label="Content Creation"
          description="愿意持续创作文章、视频或其他内容。"
          onChange={(event) => updatePreference("contentCreation", event.target.checked)}
        />
        <Checkbox
          checked={preferences.digitalProducts}
          id="digital-products"
          label="Digital Products"
          description="愿意制作可重复销售的数字产品。"
          onChange={(event) => updatePreference("digitalProducts", event.target.checked)}
        />
        <Switch
          checked={preferences.internationalMarket}
          label="International Market"
          description="愿意服务海外用户，并处理语言、支付或交付差异。"
          onCheckedChange={(value) => updatePreference("internationalMarket", value)}
        />
      </div>
    </Section>
  );
}

export function ReviewSection({ project }: { project: Project }) {
  const constraints = buildConstraints(project);
  const ready = isReadyForExplore(project);
  const founderSummary = [
    project.founder.skills.length ? `Skills: ${project.founder.skills.join(", ")}` : "Skills 尚未填写",
    project.founder.experience || "Experience 尚未填写",
    project.founder.targetMarket ? `Target Market: ${project.founder.targetMarket}` : "Target Market 尚未填写",
  ].join(" · ");
  const businessSummary = [
    project.name || "Unnamed business",
    project.businessIdea.summary || "Idea Summary 尚未填写",
    project.businessIdea.category ? `Category: ${project.businessIdea.category}` : "Category 尚未填写",
  ].join(" · ");
  const allConstraints = [...constraints.time, ...constraints.budget, ...constraints.operations];

  return (
    <Section>
      <SectionHeader
        title="Review"
        description="以下内容仅整理你刚才填写的信息，不包含分析、评分或建议。"
        actions={<Badge variant={ready ? "success" : "warning"}>{ready ? "Ready" : "Incomplete"}</Badge>}
      />
      <div className={styles.reviewGrid}>
        <Card title="Founder Summary" description="你的能力、经验与目标市场。">
          <p className={styles.summaryText}>{founderSummary}</p>
        </Card>
        <Card title="Business Summary" description="你当前描述的业务方向。">
          <p className={styles.summaryText}>{businessSummary}</p>
        </Card>
        <Card title="Current Constraints" description="由时间、预算和工作方式直接整理。">
          {allConstraints.length ? (
            <ul className={styles.constraintList}>
              {allConstraints.map((constraint) => <li key={constraint}>{constraint}</li>)}
            </ul>
          ) : (
            <p className={styles.summaryText}>尚未形成明确限制。</p>
          )}
        </Card>
        <InfoBox title="Ready for Explore" variant={ready ? "success" : "warning"}>
          {ready
            ? "Founder Context 已完整保存，可供 Explore 后续读取。"
            : "仍有必要信息未填写。你可以返回前面的步骤继续补充。"}
        </InfoBox>
      </div>
    </Section>
  );
}
