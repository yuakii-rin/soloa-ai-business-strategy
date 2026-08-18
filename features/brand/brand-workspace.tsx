"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Badge, Button, Card, Divider, EmptyState, InfoBox, Input, PageContainer, RadioGroup, Section, SectionHeader, Select, Textarea } from "@/components/ui";
import { ColorPalette } from "@/components/brand/color-palette";
import { StrategyField } from "@/components/brand/strategy-field";
import { demoProject } from "@/data/demo/demo-project";
import type { Project } from "@/types/project";
import { createDemoBrandKit, MAIN_RISKS, MODEL_LABELS } from "./brand-data";
import { isBrandKitComplete, isPathConfirmed, readAlternativePath, readBrandKit, readProject, saveBrandKit } from "./brand-storage";
import type { BrandFoundationDraft, BrandGuideDraft, BrandKit, BrandMessagingDraft, BrandVisualDraft } from "./brand-types";
import styles from "./brand.module.css";
import { ExpandableDetails, KeyTakeaways } from "@/components/visual-synthesis";
import { EditorialCanvas } from "@/components/editorial-canvas";

const foundationMeta: Array<[keyof BrandFoundationDraft, string, string, string, string]> = [
  ["positioning", "Positioning", "Short Statement｜用一句话说明为谁解决什么问题。", "定位是后续信息与视觉取舍的共同依据。", "Path selection + Explore opportunity"],
  ["targetAudience", "Audience", "Short Statement｜明确最需要这套品牌表达的人。", "受众越具体，语言、照片与产品重点越容易一致。", "Explore priority customer"],
  ["brandPromise", "Promise", "Short Statement｜写出每次交付都应兑现的体验。", "可兑现的承诺比宏大的口号更容易建立信任。", "Business idea + First solution"],
  ["differentiation", "Differentiation", "Short Statement｜说明为什么不选现有替代方案。", "差异必须连接产品、交付或体验。", "Explore competition + Path trade-off"],
  ["brandPersonality", "Personality", "Short Statement｜用带行为解释的特质描述品牌。", "有行为解释的性格词才能指导表达。", "Founder preferences + User edit"],
  ["brandPrinciples", "Brand Principles", "列出品牌长期坚持的 3–5 条表达与行动原则。", "原则帮助不同渠道保持一致。", "Brand synthesis + User edit"],
];

function timestamp(value: string) { return value ? new Intl.DateTimeFormat("zh-CN", { dateStyle: "medium", timeStyle: "short" }).format(new Date(value)) : "尚未保存"; }

export function BrandWorkspace() {
  const [project, setProject] = useState<Project | null>(null);
  const [kit, setKit] = useState<BrandKit | null>(null);
  const [alternative, setAlternative] = useState<Project["path"]["type"] | null>(null);
  const [confirmed, setConfirmed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [savedMessage, setSavedMessage] = useState("");

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      const storedProject = readProject();
      setProject(storedProject);
      setConfirmed(isPathConfirmed());
      setAlternative(readAlternativePath());
      setKit(readBrandKit() ?? createDemoBrandKit(storedProject ?? demoProject));
      setLoaded(true);
    }, 0);
    return () => window.clearTimeout(timeout);
  }, []);

  if (!loaded) return null;
  if (!project || !confirmed || !kit) return <PageContainer className={styles.workspace}><EditorialCanvas /><EmptyState title="请先确认商业路径" description="Brand 需要读取你在 Path 中主动确认的 Selected Path、Alternative Path 与 Main Risk。确认前不会进入完整 Brand Builder，也不会生成独立的视觉方案。" primaryAction={<Link className={styles.linkButton} href="/path">Back to Path</Link>} /></PageContainer>;

  const activeProject = project;
  const activeKit = kit;
  const targetCustomer = project.market.customerSegments[0]?.name || project.founder.targetMarket || "尚未定义";

  function foundation<K extends keyof BrandFoundationDraft>(key: K, value: BrandFoundationDraft[K]) { setKit((current) => current ? { ...current, ready: false, foundation: { ...current.foundation, [key]: value } } : current); }
  function messaging<K extends keyof BrandMessagingDraft>(key: K, value: BrandMessagingDraft[K]) { setKit((current) => current ? { ...current, ready: false, messaging: { ...current.messaging, [key]: value } } : current); }
  function visual<K extends keyof BrandVisualDraft>(key: K, value: BrandVisualDraft[K]) { setKit((current) => current ? { ...current, ready: false, visualDirection: { ...current.visualDirection, [key]: value } } : current); }
  function guide<K extends keyof BrandGuideDraft>(key: K, value: BrandGuideDraft[K]) { setKit((current) => current ? { ...current, ready: false, guide: { ...current.guide, [key]: value } } : current); }
  function persist(next: BrandKit = activeKit, message = "Starter Brand Kit 已保存。") { const updatedAt = new Date().toISOString(); const saved: BrandKit = { ...next, version: 1, updatedAt, lastUpdated: updatedAt }; setKit(saved); setProject(saveBrandKit(activeProject, saved)); setSavedMessage(message); }
  function reset() { const resetKit = createDemoBrandKit(activeProject); setKit(resetKit); persist(resetKit, "已恢复 Demo 品牌方向并保存。Brand Ready 已取消。"); }
  function markReady() {
    if (!isBrandKitComplete(activeKit)) {
      setSavedMessage("请先完成 Starter Brand Kit 的必要字段，并选择一个 Tagline Direction。");
      return;
    }
    persist({ ...activeKit, ready: true }, "Brand 已标记为 Ready，可以继续进入 Launch。");
  }

  return <PageContainer className={styles.workspace}><EditorialCanvas />
    <header className={styles.pageHeader}><div><h1>Brand</h1><p>把已确认的商业路径转化为可信、统一、可用于首次上线的品牌基础。品牌方向基于你已选择的商业路径，不是独立生成的视觉方案。</p></div><Badge variant={kit.ready ? "success" : "warning"}>{kit.ready ? "Ready" : "Draft"}</Badge></header>
    <InfoBox title="Starter Brand Kit">这是用于低成本启动的基础品牌方案，不是完整 VI 或法律商标文件。</InfoBox>

    <Section><SectionHeader title="Brand Overview" description="五秒内确认品牌服务谁、承诺什么、为什么不同，以及是否可进入 Launch。" />
      <div className={styles.overviewGrid}>
        <Card title="Brand Direction" actions={<Badge variant="success">Primary</Badge>}><strong>{kit.foundation.positioning}</strong><p>{MODEL_LABELS[project.path.type]} · {project.path.recommendation}</p></Card>
        <Card title="Target Audience"><strong>{targetCustomer}</strong><p>{project.market.customerSegments[0]?.needs.join("；") || project.founder.targetMarket}</p></Card>
        <Card title="Core Promise"><strong>{kit.foundation.brandPromise}</strong></Card>
        <Card title="Differentiation"><strong>{kit.foundation.differentiation}</strong></Card>
        <Card title="Brand Readiness"><strong>{kit.ready ? "Ready" : "Needs Review"}</strong><p>{kit.ready ? "基础品牌可用于低成本启动。" : "完成必要字段后由你主动确认。"}</p></Card>
      </div>
      <div className={styles.summaryBar}><span><strong>Alternative Path</strong> {alternative ? MODEL_LABELS[alternative] : "未保存"}</span><span><strong>Main Risk</strong> {MAIN_RISKS[project.path.type]}</span><span><strong>Last updated</strong> {timestamp(kit.lastUpdated)}</span></div>
    </Section>

    <Section><SectionHeader title="Foundation" description="先把品牌为什么存在、服务谁和如何兑现价值写清楚。每次编辑都会取消 Ready，直到你再次确认。" />
      <KeyTakeaways items={[{ label: "Audience", value: kit.foundation.targetAudience, tone: "info" }, { label: "Promise", value: kit.foundation.brandPromise, tone: "success" }, { label: "Difference", value: kit.foundation.differentiation, tone: "neutral" }]} />
      <Card><div className={styles.fieldGrid}><Input id="brand-name" label="Brand Name" helperText="用于首次上线的工作名称，不代表商标可注册。" value={kit.foundation.brandName} onChange={(event) => foundation("brandName", event.currentTarget.value)} />{foundationMeta.map(([key, label, description, why, evidence]) => <StrategyField key={key} id={`foundation-${key}`} label={label} description={description} why={why} evidence={evidence} value={kit.foundation[key]} onChange={(value) => foundation(key, value)} />)}</div></Card>
    </Section>

    <Section><SectionHeader title="Messaging" description="以中文策略说明为主，保留必要的英文品牌术语。Tagline 提供三个方向，由你主动选择或继续编辑。" />
      <div className={styles.twoColumn}>
        <Card title="Core Message"><div className={styles.stack}><Textarea label="Core Message" value={kit.messaging.valueProposition} onChange={(e) => messaging("valueProposition", e.currentTarget.value)} /><Textarea label="Supporting Messages" value={kit.messaging.messagingPillars} onChange={(e) => messaging("messagingPillars", e.currentTarget.value)} /><ExpandableDetails title="Brand Story｜品牌故事"><Textarea value={kit.messaging.brandStory} onChange={(e) => messaging("brandStory", e.currentTarget.value)} /></ExpandableDetails></div></Card>
        <Card title="Tagline Directions" description="保留三个方向与适用场景，不会自动替你选定。"><div className={styles.stack}>{kit.messaging.taglineDirections.map((tagline, index) => <div className={styles.taglineDirection} key={index}><Input label={`Direction ${index + 1}`} value={tagline} onChange={(e) => { const next = [...kit.messaging.taglineDirections] as [string, string, string]; next[index] = e.currentTarget.value; messaging("taglineDirections", next); }} /><p><strong>Best for</strong> {index === 0 ? "Homepage hero｜首页主张" : index === 1 ? "Social launch｜社交发布" : "International profile｜国际简介"}</p></div>)}<RadioGroup name="selected-tagline" label="Preferred Direction" description="选择只表示当前偏好。" value={kit.messaging.selectedTagline} options={kit.messaging.taglineDirections.map((item) => ({ value: item, label: item }))} onValueChange={(value) => messaging("selectedTagline", value)} /></div></Card>
        <Card title="Voice & Vocabulary"><div className={styles.stack}><Textarea label="Tone of Voice" helperText="保持 3–5 个维度，并说明每个维度如何体现在表达中。" value={kit.messaging.toneOfVoice} onChange={(e) => messaging("toneOfVoice", e.currentTarget.value)} /><Input label="Words to Use" value={kit.messaging.wordsToUse} onChange={(e) => messaging("wordsToUse", e.currentTarget.value)} /><Input label="Words to Avoid" value={kit.messaging.wordsToAvoid} onChange={(e) => messaging("wordsToAvoid", e.currentTarget.value)} /></div></Card>
        <Card title="Example Copy"><div className={styles.stack}><Textarea label="Homepage Headline" value={kit.messaging.homepageHeadline} onChange={(e) => messaging("homepageHeadline", e.currentTarget.value)} /><Textarea label="Social Bio" value={kit.messaging.socialBio} onChange={(e) => messaging("socialBio", e.currentTarget.value)} /><Textarea label="Product Description" value={kit.messaging.productDescription} onChange={(e) => messaging("productDescription", e.currentTarget.value)} /></div></Card>
      </div>
    </Section>

    <Section><SectionHeader title="Visual Direction" description="这里只定义方向和使用原则，不生成真实 Logo、商标图形、图片或字体文件。" />
      <Card title="Color Palette" description="五个固定颜色来自 Demo 品牌的自然、克制方向，并为背景、文字与行动色分配用途。"><ColorPalette colors={kit.visualDirection.colors} /></Card>
      <div className={styles.twoColumn}>
        <Card title="Typography Direction"><div className={styles.typeSample}><span>Heading / 安静的日常</span><p>Body / 清楚说明材质、尺寸与使用场景。</p><em>Accent / Made for quiet moments.</em></div><Divider /><div className={styles.stack}><Select label="Heading Direction" value={kit.visualDirection.typographyHeading} options={[{ label: "System Sans / Semibold", value: kit.visualDirection.typographyHeading }]} onChange={(e) => visual("typographyHeading", e.currentTarget.value)} /><Textarea label="Body" value={kit.visualDirection.typographyBody} onChange={(e) => visual("typographyBody", e.currentTarget.value)} /><Textarea label="Accent" value={kit.visualDirection.typographyAccent} onChange={(e) => visual("typographyAccent", e.currentTarget.value)} /></div></Card>
        <Card title="Logo Direction" description="以下仅为文字概念占位，不是 Logo 设计，也不声称可直接注册。"><div className={styles.logoPlaceholders}><div><small>WORDMARK</small><strong>{kit.foundation.brandName}</strong></div><div><small>SYMBOL</small><strong>Concept only</strong></div><div><small>LOCKUP</small><strong>{kit.foundation.brandName} / Descriptor</strong></div></div><Divider /><div className={styles.stack}><Textarea label="Wordmark" value={kit.visualDirection.logoWordmark} onChange={(e) => visual("logoWordmark", e.currentTarget.value)} /><Textarea label="Symbol" value={kit.visualDirection.logoSymbol} onChange={(e) => visual("logoSymbol", e.currentTarget.value)} /><Textarea label="Lockup" value={kit.visualDirection.logoLockup} onChange={(e) => visual("logoLockup", e.currentTarget.value)} /></div></Card>
      </div>
      <div className={styles.doDont}><Card title="Photography Do"><p>{kit.visualDirection.photographySubject}</p><p>{kit.visualDirection.photographyLighting}</p><p>{kit.visualDirection.photographyComposition}</p></Card><Card title="Photography Don’t"><p>{kit.visualDirection.photographyAvoid}</p></Card></div>
      <ExpandableDetails title="Edit Photography Style｜编辑摄影细节"><Card><div className={styles.fieldGrid}>{([['photographySubject','Subject'],['photographyLighting','Lighting'],['photographyBackground','Background'],['photographyComposition','Composition'],['photographyEditing','Editing Direction'],['photographyAvoid','What to Avoid']] as Array<[keyof BrandVisualDraft,string]>).map(([key,label]) => <Textarea key={key} label={label} value={String(kit.visualDirection[key])} onChange={(e) => visual(key, e.currentTarget.value)} />)}</div></Card></ExpandableDetails>
      <div className={styles.doDont}><Card title="Layout Do"><p>{kit.visualDirection.layoutPrinciples}</p></Card><Card title="Layout Don’t"><p>不要让多条信息争夺同一视觉层级；不要用复杂装饰替代清晰结构。</p></Card></div><Card title="Social Look & Feel"><Textarea value={kit.visualDirection.socialLookAndFeel} onChange={(e) => visual("socialLookAndFeel", e.currentTarget.value)} /></Card>
    </Section>

    <Section><SectionHeader title="Brand Guide" description="Starter Brand Kit 汇总基础、信息与视觉使用规则。所有内容保持可编辑，只有你主动确认后才会进入 Ready。" actions={<Badge variant={kit.ready ? "success" : "neutral"}>{kit.ready ? "Brand Ready" : "Needs Review"}</Badge>} />
      <div className={styles.guideGrid}><Card title="Brand Foundation"><p><strong>{kit.foundation.brandName}</strong></p><p>{kit.foundation.positioning}</p><p>{kit.foundation.brandPromise}</p></Card><Card title="Messaging"><p>{kit.messaging.valueProposition}</p><p><strong>Tagline</strong> {kit.messaging.selectedTagline || "尚未最终选择"}</p></Card><Card title="Color Usage"><ColorPalette colors={kit.visualDirection.colors} /></Card><Card title="Typography Hierarchy"><p><strong>Heading</strong> {kit.visualDirection.typographyHeading}</p><p><strong>Body</strong> {kit.visualDirection.typographyBody}</p><p><strong>Accent</strong> {kit.visualDirection.typographyAccent}</p></Card></div>
      <div className={styles.doDont}><Card title="Do"><p>{kit.guide.logoUsage}</p><p>{kit.guide.imageSelection}</p></Card><Card title="Don’t"><p>{kit.guide.commonMistakes}</p></Card></div><ExpandableDetails title="Edit detailed usage guidance"><div className={styles.twoColumn}><Card title="Logo Usage Guidance"><Textarea value={kit.guide.logoUsage} onChange={(e) => guide("logoUsage", e.currentTarget.value)} /></Card><Card title="Image Selection"><Textarea value={kit.guide.imageSelection} onChange={(e) => guide("imageSelection", e.currentTarget.value)} /></Card><Card title="Tone Examples"><Textarea value={kit.guide.toneExamples} onChange={(e) => guide("toneExamples", e.currentTarget.value)} /></Card><Card title="Common Mistakes"><Textarea value={kit.guide.commonMistakes} onChange={(e) => guide("commonMistakes", e.currentTarget.value)} /></Card></div></ExpandableDetails>
      {savedMessage ? <InfoBox variant={kit.ready ? "success" : "info"} aria-live="polite">{savedMessage}</InfoBox> : null}
      <div className={styles.actions}><Button variant="secondary" onClick={() => setSavedMessage("所有字段已处于编辑状态。修改后请保存。")}>Edit</Button><Button onClick={() => persist()}>Save</Button><Button variant="ghost" onClick={reset}>Reset to Demo</Button><Button variant="secondary" disabled={kit.ready || !isBrandKitComplete(kit)} onClick={markReady}>{kit.ready ? "Ready" : "Mark as Ready"}</Button>{kit.ready ? <Link className={`${styles.linkButton} ${styles.primaryLink}`} href="/launch">Continue to Launch</Link> : <Button disabled>Continue to Launch</Button>}</div>
      <InfoBox title="使用边界">这是用于低成本启动的基础品牌方案，不是完整 VI 或法律商标文件。没有生成真实 Logo，也没有进行商标注册判断。</InfoBox>
    </Section>
  </PageContainer>;
}
