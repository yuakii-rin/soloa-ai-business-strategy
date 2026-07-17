import { demoProject } from "@/data/demo/demo-project";

const sourceOverview = demoProject.market.overview;
const sourceEvidence = demoProject.market.opportunities[0]?.evidence[0] ?? "适合小批量测试";
const sourceRisk = demoProject.market.risks[0] ?? "制作时间限制销量";

export const exploreSummary = {
  worthResearching: "值得继续研究，但应先验证用户是否愿意为稳定品质与手作质感付费，而不是直接扩大产品线。",
  primaryOpportunity: "以标准化小套装切入，同时测试可重复销售的数字图解，减少每笔收入对手工工时的依赖。",
  primaryConstraint: "每周可用时间与人工制作效率会限制实体成品的销量上限。",
};

export const marketFindings = [
  {
    id: "category-overview",
    title: "Category Overview",
    kind: "Fact",
    finding: sourceOverview,
    evidence: "Demo Project 将品类定义为 Handmade home goods，并记录用户关注实用、送礼与手作质感。",
    implication: "需求不是来自单纯的装饰冲动，而是来自对日常空间、小额改善和礼赠场景的组合需求。",
    counterpoint: "现有资料只覆盖一个演示客群，不能代表整个手作家居市场。",
    confidence: "Medium",
  },
  {
    id: "market-dynamics",
    title: "Market Dynamics",
    kind: "Interpretation",
    finding: "购买吸引力来自可感知的材质与故事，但复购和规模会受到制作时间影响。",
    evidence: `Demo Data 同时记录“${sourceEvidence}”与“${sourceRisk}”。`,
    implication: "首轮应缩小款式和配色，让价值表达聚焦，避免用复杂定制换取短期订单。",
    counterpoint: "若用户把独特定制视为核心价值，过度标准化可能削弱购买理由。",
    confidence: "Medium",
  },
  {
    id: "market-maturity",
    title: "Market Maturity",
    kind: "Interpretation",
    finding: "手作家居已是可理解的成熟购买类别，差异主要来自风格、品质稳定性与场景表达。",
    evidence: "Demo Data 中已有本地手作市集卖家与批量家居替代品，说明用户并不需要被教育什么是杯垫。",
    implication: "进入市场的重点应是解释为什么选择这一套，而不是解释产品基本用途。",
    counterpoint: "数字图解面对的是制作者，与成品购买者的成熟度和判断标准不同。",
    confidence: "Medium",
  },
  {
    id: "entry-barriers",
    title: "Entry Barriers",
    kind: "Fact",
    finding: "启动资金门槛较低，但稳定供货、人工效率和一致品质构成持续门槛。",
    evidence: "Demo Project 的预算为小额测试规模，风险明确包含制作时间限制销量与价格敏感。",
    implication: "可以低成本进入，但不能把低启动成本误解为容易获得可持续利润。",
    counterpoint: "如果采用预售、限量批次或数字产品，部分供货压力可以被降低。",
    confidence: "High",
  },
  {
    id: "market-boundary",
    title: "Domestic vs. International",
    kind: "Assumption",
    finding: "当前更适合先验证本地或国内需求，国际市场暂不应成为首轮重点。",
    evidence: "Founder Profile 的国际市场偏好会参与 Founder Fit；Demo Founder 当前不偏好国际市场。",
    implication: "首轮渠道、定价和交付设计可围绕熟悉的国内购买环境。",
    counterpoint: "数字图解天然具备跨境交付优势，国内验证不应被视为永久边界。",
    confidence: "Low",
  },
  {
    id: "key-risks",
    title: "Key Risks",
    kind: "Fact",
    finding: "核心风险是人工时间压缩利润，以及目标用户对价格较敏感。",
    evidence: demoProject.market.risks.join("；"),
    implication: "验证必须同时观察购买意愿与实际制作耗时，不能只看点赞或咨询。",
    counterpoint: "礼赠场景和稳定品质可能支持比日常自用更高的价格接受度。",
    confidence: "High",
  },
] as const;

export const customerSegments = [
  {
    name: "租房布置爱好者",
    context: "希望用少量、可移动的小物改善临时居住空间，不愿投入大型家具。",
    jobs: ["低成本改善日常空间", "让房间更有个人风格", "找到实用且适合拍照的小物"],
    needs: demoProject.market.customerSegments[0]?.needs ?? [],
    painPoints: demoProject.market.customerSegments[0]?.painPoints ?? [],
    buyingMotivation: demoProject.market.customerSegments[0]?.buyingMotivation ?? [],
    barriers: ["担心手作溢价过高", "难以在线判断耐用性与清洁难度"],
    priceSensitivity: "Medium–High：会比较批量产品，但可能为成套设计与稳定品质多付一些。",
    unmetNeeds: "兼顾手作质感、实用性、可负担价格与清晰养护说明的小套装。",
    alternatives: ["购买批量生产的杯垫", "用现有餐垫或纸巾替代", "收藏灵感但不购买"],
    statedVsBehavior: "可能会说喜欢独特手作，但实际购买更受价格、配色适配和清洁便利影响。",
    evidence: "Demo Data 记录了“小成本改善居住氛围”、批量产品缺少个性，以及实用、送礼和手作质感等动机。",
    counterpoint: "现有资料没有直接购买记录，审美兴趣不一定会转化为原价订单。",
    confidence: "Medium",
  },
  {
    name: "轻量礼赠购买者",
    context: "需要不昂贵、看起来有心意、无需复杂挑选的生日或乔迁小礼物。",
    jobs: ["快速完成一次体面的送礼", "让礼物显得不批量化", "控制预算与决策时间"],
    needs: ["清晰的成套选择", "可直接送出的包装", "稳定交付时间"],
    painPoints: ["定制沟通成本高", "手作商品交期不确定"],
    buyingMotivation: ["礼物有故事", "外观完整", "价格容易接受"],
    barriers: ["不了解收礼者风格", "临近日期时无法等待制作"],
    priceSensitivity: "Medium：比自用更看重完整体验，但仍需要明确的预算档位。",
    unmetNeeds: "无需定制沟通、交付预期清楚的标准化手作礼赠套装。",
    alternatives: ["连锁生活方式商店礼品", "鲜花或食品", "临时购买通用礼盒"],
    statedVsBehavior: "可能强调心意与独特，实际会优先选择能准时送达、无需反复沟通的方案。",
    evidence: "Demo Data 将“适合送礼”列为动机，并指出定制价格和供应不稳定可能形成阻力。",
    counterpoint: "轻量礼赠购买者是基于现有动机延伸的细分，仍需访谈或订单验证。",
    confidence: "Low",
  },
] as const;

export const competitors = [
  { id: "market-seller", name: "本地手作市集卖家", type: "Direct", offer: "小批量手工家居用品", pricing: "每组 60–120 元（Demo Data）", positioning: "面对面体验与独特手作", channel: "线下市集", strength: "材质体验直观", weakness: "款式与供应不稳定" },
  { id: "lifestyle-store", name: "生活方式家居店", type: "Indirect", offer: "标准化家居小物", pricing: "多价格带，需验证", positioning: "方便、统一、易搭配", channel: "零售与电商", strength: "选择方便、供货稳定", weakness: "缺少手作感与个人故事" },
  { id: "do-nothing", name: "继续使用现有物品", type: "Substitute", offer: "餐垫、纸巾或不使用杯垫", pricing: "无新增支出", positioning: "够用即可", channel: "既有习惯", strength: "零决策、零成本", weakness: "无法满足审美与礼赠需求" },
] as const;

export const competitionSummary = [
  ["Most Crowded", "低价、可爱风格的单件手作小物最拥挤。"],
  ["Most Homogeneous", "“治愈、温暖、独一无二”的表达容易同质化。"],
  ["Possible Gap", "规格克制、品质稳定、适合直接送礼的小套装仍可能有空白。"],
  ["Unrealistic for Solo Founder", "依靠大量 SKU、持续现货和低价走量竞争，对有限工时的个人创业者不现实。"],
] as const;

export const opportunities = [
  {
    id: "standard-sets",
    title: "标准化手作礼赠套装",
    status: "Strong Signal",
    targetCustomer: "租房布置爱好者与轻量礼赠购买者",
    unmetNeed: "想获得有手作感、价格可理解、无需复杂定制的完整小套装。",
    evidence: "Demo Data 已显示实用、送礼、手作质感是购买动机，且固定规格适合低预算小批量测试。",
    competitiveGap: "用稳定规格、明确交付与克制配色区别于供应不稳的市集单品。",
    implication: "首轮应限制 SKU，并把准时交付、成套体验与真实工时作为同等重要的验证指标。",
    risk: "人工制作时间仍可能使利润不足。",
    confidence: "High",
    counterpoint: "标准化可能降低追求独一无二用户的吸引力。",
    validation: "记录目标价格下的原价购买，以及每套真实制作、包装与沟通耗时。",
    fit: { skills: 3, time: 2, budget: 3, preferences: ["inventory"] },
  },
  {
    id: "digital-pattern",
    title: "入门数字图解",
    status: "Worth Testing",
    targetCustomer: "希望自己完成简洁家居小物的初学钩织者",
    unmetNeed: "需要步骤清楚、成品审美克制、错误点有解释的入门图解。",
    evidence: "Demo Founder 有钩织经验且偏好数字产品；数字交付可缓解成品销售受工时限制的问题。",
    competitiveGap: "把图解定位为可完成的日常设计，而不是堆叠大量花样。",
    implication: "可以先制作一个最小图解样稿，以较少持续工时验证另一种收入方式。",
    risk: "Demo Data 尚未提供图解购买需求的直接证据。",
    confidence: "Medium",
    counterpoint: "会制作成品不等于能清楚教学，用户也可能优先使用免费教程。",
    validation: "邀请目标用户按样稿独立完成，并验证是否愿意为清晰度和设计付费。",
    fit: { skills: 2, time: 3, budget: 3, preferences: ["digitalProducts", "contentCreation"] },
  },
  {
    id: "custom-orders",
    title: "复杂一对一定制",
    status: "Weak Fit",
    targetCustomer: "有明确尺寸、配色或纪念需求的定制买家",
    unmetNeed: "希望产品完全匹配个人空间或礼赠故事。",
    evidence: "定制可能放大独特性，但 Demo 约束明确建议避免复杂定制。",
    competitiveGap: "深度沟通与独特成品可以形成区别。",
    implication: "除非价格足以覆盖沟通与返工，否则不应把复杂定制作为当前主要机会。",
    risk: "沟通、返工和单件制作会占用大量不可复用工时。",
    confidence: "High",
    counterpoint: "若只开放少量高价名额，定制可能成为研究需求的窗口。",
    validation: "在不承诺交付的前提下访谈定制需求，并核对可接受价格是否覆盖全部工时。",
    fit: { skills: 2, time: 0, budget: 2, preferences: ["oneToOneService"] },
  },
] as const;
