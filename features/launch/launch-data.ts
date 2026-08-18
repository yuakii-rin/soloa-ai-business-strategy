import type { Project } from "../../types/project.ts";
import type { ChannelComparison, LaunchDraft } from "./launch-types.ts";

const MODEL_LABELS: Record<Project["path"]["type"], string> = {
  "handmade-products": "Handmade Products",
  "digital-products": "Digital Products",
  services: "Services",
  courses: "Courses",
  membership: "Membership",
  "content-business": "Content Business",
  "brand-partnerships": "Brand Partnerships",
};

export { MODEL_LABELS };

export const CHANNEL_COMPARISONS: ChannelComparison[] = [
  { name: "小红书", fit: "真实场景和细节适合触达中文生活方式用户。", cost: "Low", time: "Medium", risk: "需要持续、真实的内容表达。", notYetReason: "若无法每周稳定发布，暂不作为唯一获客渠道。" },
  { name: "Instagram", fit: "视觉明确、面向国际用户时更合适。", cost: "Low", time: "Medium", risk: "冷启动反馈较慢。", notYetReason: "当前不做国际市场时无需优先投入。" },
  { name: "YouTube", fit: "适合演示过程、教学和长期信任建立。", cost: "Low–Medium", time: "High", risk: "首轮测试制作负担偏高。", notYetReason: "30 天验证期内，视频制作成本高于反馈速度。" },
  { name: "Etsy", fit: "适合标准化手作或数字产品的国际交易测试。", cost: "Medium", time: "Medium", risk: "平台竞争与费用需要验证。", notYetReason: "产品和跨境交付尚未标准化前不优先。" },
  { name: "Shopify", fit: "已有稳定流量后可控制品牌和交易体验。", cost: "Medium", time: "Medium", risk: "需要自行获取流量。", notYetReason: "首轮需求未验证，不值得先承担建站与维护。" },
  { name: "Independent Website", fit: "适合作为可信信息页，而非早期单独获客。", cost: "Medium", time: "Medium", risk: "搭建工作可能早于需求验证。", notYetReason: "没有稳定流量时，只保留轻量信息页即可。" },
  { name: "Direct Sales", fit: "能快速获得价格、价值和交付的直接反馈。", cost: "Low", time: "Low–Medium", risk: "样本较小且依赖主动沟通。", notYetReason: "若无法接触目标用户，再切换到内容渠道。" },
];

function firstCustomer(project: Project) {
  return project.market.customerSegments[0]?.name || project.brand.foundation.audience || project.founder.targetMarket;
}

export function createDemoLaunchDraft(project: Project): LaunchDraft {
  const handmade = project.path.type === "handmade-products";
  const offer = project.launch.plan.offer || project.path.recommendation || project.businessIdea.solution;
  const range = project.launch.plan.pricing || project.path.pricing;
  const channels = project.launch.plan.channels;
  const questions = project.path.validationQuestions;
  const validation = project.launch.validation;

  return {
    version: 1,
    updatedAt: "",
    firstOffer: {
      offerName: offer,
      offerType: MODEL_LABELS[project.path.type],
      targetCustomer: firstCustomer(project),
      coreValue: project.brand.messaging.valueProposition || project.businessIdea.solution,
      included: handmade ? "两款固定配色、统一规格、基础包装与使用说明" : "一个明确结果、固定范围与一次标准交付",
      excluded: handmade ? "复杂定制、大量备货、完整产品系列与国际配送" : "长期运营、多个商业模式、复杂定制与持续支持",
      minimumViableScope: offer,
      deliveryMethod: handmade ? "小批量预售后制作并直接交付" : "通过一个主要渠道完成标准化交付",
      estimatedSetupTime: "8 hours",
      estimatedWeeklyDeliveryTime: `${Math.max(1, Math.round(project.founder.weeklyHours / 2))} hours`,
    },
    pricing: {
      currency: project.founder.currency,
      materialCost: "24",
      toolCost: "0",
      platformCost: "5",
      timeCost: "30",
      estimatedTotalCost: "约 59（Demo Assumption）",
      pricingLogic: "覆盖直接成本与基础时间投入，并保留小范围测试空间。",
      recommendedRange: range,
      minimumViablePrice: range.split(/[–-]/)[0]?.replace(/[^0-9.]/g, "") || "79",
      marginEstimate: "方向性判断：目标价格高于估算成本，但需用真实制作时间复核。",
      pricingAssumptions: "材料采购量较小；工具已具备；平台费用按单次交易估计；时间成本由用户自行确认。",
    },
    channels: {
      primaryChannel: channels[0] || (handmade ? "小红书" : "Direct Sales"),
      secondaryChannel: channels[1] || "Direct Sales",
      contentChannel: project.founder.preferences.contentCreation ? "小红书" : "None yet",
      salesChannel: handmade ? "Direct Sales" : "Independent Website",
      whyItFits: `当前路径为 ${MODEL_LABELS[project.path.type]}，预算 ${project.founder.currency} ${project.founder.budget}，每周可投入 ${project.founder.weeklyHours} 小时；优先选择低设置成本且能快速获得反馈的渠道。`,
      setupCost: `控制在启动预算 ${project.founder.currency} ${project.founder.budget} 内`,
      timeRequirement: `每周不超过 ${Math.max(1, Math.round(project.founder.weeklyHours / 3))} 小时用于渠道`,
      mainRisk: project.market.risks[0] || project.market.opportunities[0]?.risk || "渠道反馈样本可能不足。",
      whatNotToUseYet: "YouTube、Shopify 与完整 Independent Website 暂不作为首轮主要投入。",
    },
    plan: [
      { id: "week-1", title: "Week 1", phase: "Prepare", goal: "锁定最小范围与验证标准", keyTasks: "确认 Offer 范围；核对成本；准备样品或交付模板", expectedOutput: "可展示的第一版 Offer", timeEstimate: "3 hours", costEstimate: "低于总预算的 30%", dependency: "Path confirmed；Brand ready", completed: false },
      { id: "week-2", title: "Week 2", phase: "Build", goal: "完成可发布的最小版本", keyTasks: "完成样品；准备价格说明；整理品牌基础文案", expectedOutput: "可交付版本与销售说明", timeEstimate: "4 hours", costEstimate: "低于总预算的 40%", dependency: "First Offer 与 Pricing", completed: false },
      { id: "week-3", title: "Week 3", phase: "Publish", goal: "在主要渠道完成第一次真实展示", keyTasks: "发布一次；主动触达目标用户；记录咨询与价格反馈", expectedOutput: "真实触达、咨询与购买行为记录", timeEstimate: "3 hours", costEstimate: "低于总预算的 20%", dependency: "Primary Channel 与可交付版本", completed: false },
      { id: "week-4", title: "Week 4", phase: "Learn", goal: "根据预先定义的信号做下一步决定", keyTasks: "汇总指标；区分兴趣与付费行为；选择继续、调整或停止", expectedOutput: "一次有依据的 Launch 决策", timeEstimate: "2 hours", costEstimate: "预留总预算的 10%", dependency: "Validation criteria 与实际反馈", completed: false },
    ],
    validation: {
      keyAssumptions: `${firstCustomer(project)}愿意为${offer}按目标价格付费，且交付能控制在每周 ${project.founder.weeklyHours} 小时内。`,
      validationQuestions: questions.length ? questions : ["目标用户是否愿意为第一版 Offer 付费？"],
      successMetrics: validation.successMetrics.length ? validation.successMetrics : ["获得有效咨询", "完成原价订单"],
      successSignal: validation.continueCriteria.join("；") || "出现目标价格下的真实购买行为。",
      adjustSignal: validation.adjustCriteria.join("；") || "有明确兴趣，但在价格、范围或渠道上持续遇到同一阻力。",
      stopSignal: validation.stopCriteria.join("；") || "完成两轮有效展示后仍没有目标用户的有效咨询。",
      continueCriteria: validation.continueCriteria.length ? validation.continueCriteria : ["出现至少一个按目标价格支付的真实订单"],
      adjustCriteria: validation.adjustCriteria.length ? validation.adjustCriteria : ["有明确需求，但价格、范围或渠道连续出现同一阻力"],
      stopCriteria: validation.stopCriteria.length ? validation.stopCriteria : ["完成两轮有效测试后仍没有目标用户的有效咨询"],
      reviewDate: "2026-08-15",
      nextDecision: "根据真实行为选择继续同一 Offer、调整一项关键假设或停止本轮测试。",
      decision: "revision",
    },
    lastUpdated: "",
  };
}
