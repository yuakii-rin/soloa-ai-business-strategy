import type { BusinessModel, BusinessModelType } from "@/types/project";

export type PathWeights = {
  lowBudget: number;
  limitedTime: number;
  incomePotential: number;
  scalability: number;
  fastValidation: number;
  lifestyleFit: number;
};

export type PathPreset = "lean-start" | "balanced-growth" | "scale-first" | "custom";

export const PRESET_WEIGHTS: Record<Exclude<PathPreset, "custom">, PathWeights> = {
  "lean-start": { lowBudget: 10, limitedTime: 9, incomePotential: 6, scalability: 4, fastValidation: 10, lifestyleFit: 8 },
  "balanced-growth": { lowBudget: 6, limitedTime: 6, incomePotential: 8, scalability: 7, fastValidation: 7, lifestyleFit: 7 },
  "scale-first": { lowBudget: 3, limitedTime: 4, incomePotential: 9, scalability: 10, fastValidation: 5, lifestyleFit: 5 },
};

export const DEFAULT_WEIGHTS = PRESET_WEIGHTS["lean-start"];

export const PRESET_LABELS: Record<PathPreset, string> = {
  "lean-start": "Lean Start",
  "balanced-growth": "Balanced Growth",
  "scale-first": "Scale First",
  custom: "Custom",
};

export const WEIGHT_LABELS: Record<keyof PathWeights, string> = {
  lowBudget: "Low Budget",
  limitedTime: "Limited Time",
  incomePotential: "Income Potential",
  scalability: "Scalability",
  fastValidation: "Fast Validation",
  lifestyleFit: "Lifestyle Fit",
};

export const MODEL_LABELS: Record<BusinessModelType, string> = {
  "handmade-products": "Handmade Products｜手工成品",
  "digital-products": "Digital Products｜数字产品",
  services: "Services｜服务",
  courses: "Courses｜课程",
  membership: "Membership｜会员订阅",
  "content-business": "Content Business｜内容业务",
  "brand-partnerships": "Brand Partnerships｜品牌合作",
};

export const BUSINESS_MODELS: readonly BusinessModel[] = [
  { type: "handmade-products", scores: { Demand: 7, StartupCost: 7, TimeRequired: 8, ProfitPotential: 6, Scalability: 3, FounderFit: 6, SpeedToTest: 8, OperationalComplexity: 7, Risk: 6 }, recommendation: "用少量标准款测试真实购买意愿。", pricing: "按单品或小套装收费", validationQuestions: ["用户是否愿意为手作差异支付溢价？", "单件交付时间能否支持目标收入？"] },
  { type: "digital-products", scores: { Demand: 7, StartupCost: 2, TimeRequired: 5, ProfitPotential: 8, Scalability: 9, FounderFit: 7, SpeedToTest: 8, OperationalComplexity: 3, Risk: 5 }, recommendation: "先做一个可单独购买的最小数字产品。", pricing: "一次性购买或产品组合", validationQuestions: ["目标用户会为哪一个具体结果付费？", "最小版本能否在一周内交付？"] },
  { type: "services", scores: { Demand: 8, StartupCost: 1, TimeRequired: 9, ProfitPotential: 8, Scalability: 3, FounderFit: 7, SpeedToTest: 10, OperationalComplexity: 5, Risk: 4 }, recommendation: "用边界清晰的服务包快速验证付费需求。", pricing: "固定范围服务包", validationQuestions: ["客户愿意为哪项明确结果付费？", "每周容量可以服务多少客户？"] },
  { type: "courses", scores: { Demand: 6, StartupCost: 3, TimeRequired: 7, ProfitPotential: 8, Scalability: 8, FounderFit: 6, SpeedToTest: 5, OperationalComplexity: 5, Risk: 6 }, recommendation: "先用小型工作坊验证学习需求。", pricing: "单次工作坊或课程", validationQuestions: ["Founder 是否具备可信的教学成果？", "用户更需要内容还是反馈？"] },
  { type: "membership", scores: { Demand: 5, StartupCost: 3, TimeRequired: 8, ProfitPotential: 7, Scalability: 7, FounderFit: 5, SpeedToTest: 4, OperationalComplexity: 8, Risk: 7 }, recommendation: "先验证持续价值，再承诺长期会员制。", pricing: "月度或年度订阅", validationQuestions: ["每月持续交付的核心价值是什么？", "用户是否有重复出现的需求？"] },
  { type: "content-business", scores: { Demand: 7, StartupCost: 2, TimeRequired: 8, ProfitPotential: 6, Scalability: 9, FounderFit: 6, SpeedToTest: 6, OperationalComplexity: 5, Risk: 7 }, recommendation: "先验证内容主题能否持续吸引目标人群。", pricing: "广告、订阅或产品转化", validationQuestions: ["能否稳定输出有明确定位的内容？", "不出镜时采用什么可信表达形式？"] },
  { type: "brand-partnerships", scores: { Demand: 5, StartupCost: 2, TimeRequired: 6, ProfitPotential: 8, Scalability: 6, FounderFit: 5, SpeedToTest: 4, OperationalComplexity: 6, Risk: 8 }, recommendation: "先积累可证明的受众与合作案例。", pricing: "项目合作或长期赞助", validationQuestions: ["目前是否已有可量化的受众影响力？", "哪些品牌与受众高度重合？"] },
] as const;

export type ModelGuidance = {
  why: string;
  marketSupport: string;
  risk: string;
  tradeOff: string;
  couldGoWrong: string;
  assumptions: string[];
  lowCostTest: string;
  successSignal: string;
  failureSignal: string;
  timeToTest: string;
};

export const MODEL_GUIDANCE: Record<BusinessModelType, ModelGuidance> = {
  "handmade-products": { why: "能直接把现有制作技能转化为可展示的实物价值。", marketSupport: "Explore 中与审美、礼赠或实用性相关的机会可提供需求线索。", risk: "人工与库存会限制利润和增长。", tradeOff: "更快获得真实订单，但交付容量较低。", couldGoWrong: "用户喜欢作品却不接受覆盖工时的价格。", assumptions: ["目标客群重视手作差异", "标准化款式仍有吸引力"], lowCostTest: "制作 2 个样品并开放限量预订。", successSignal: "出现按目标价格支付的订单。", failureSignal: "只有点赞或询价，没有原价购买。", timeToTest: "1–2 weeks" },
  "digital-products": { why: "启动成本低，可重复销售，也容易缩小为一个明确结果。", marketSupport: "清晰、重复出现的问题适合转化为模板、指南或工具。", risk: "产品容易被认为可替代或价值不清。", tradeOff: "前期需要制作，但后续交付负担较低。", couldGoWrong: "做出完整产品后才发现问题不够迫切。", assumptions: ["用户愿意为节省时间或减少错误付费", "Founder 能把经验结构化"], lowCostTest: "先售卖大纲、样例或最小模板。", successSignal: "目标用户愿意预购或留下明确购买承诺。", failureSignal: "用户认可主题但不愿付费。", timeToTest: "3–7 days" },
  services: { why: "无需库存或大额投入，可直接利用技能快速测试需求。", marketSupport: "明确且紧迫的问题通常更容易通过服务获得首批收入。", risk: "收入依赖个人时间，容易形成交付瓶颈。", tradeOff: "验证和变现更快，但可扩展性有限。", couldGoWrong: "服务范围失控，实际时薪远低于预期。", assumptions: ["Founder 的技能能解决高价值问题", "客户愿意接受标准化服务范围"], lowCostTest: "向 5 位目标客户介绍一个固定范围服务包。", successSignal: "至少 1 位客户愿意按目标价格付费。", failureSignal: "客户有需求但只接受明显低价。", timeToTest: "2–5 days" },
  courses: { why: "可把可教的经验转成可重复交付的学习产品。", marketSupport: "当用户需要系统方法和反馈时，课程比单一内容更有价值。", risk: "制作投入较大，且需要信任与学习结果证明。", tradeOff: "有扩展潜力，但验证速度慢于服务或数字产品。", couldGoWrong: "内容完整，却没有足够强的学习动机或完成率。", assumptions: ["Founder 有可验证的方法", "用户愿意投入时间学习"], lowCostTest: "举办一次 60 分钟付费小型工作坊。", successSignal: "达到预设报名人数并收到结果型反馈。", failureSignal: "免费感兴趣，付费报名不足。", timeToTest: "1–2 weeks" },
  membership: { why: "适合持续发生的问题和需要长期陪伴的用户。", marketSupport: "重复需求与稳定社群互动可以支持订阅。", risk: "持续交付和留存压力高。", tradeOff: "收入更可预测，但运营承诺长期存在。", couldGoWrong: "首月加入后快速流失，维护成本持续上升。", assumptions: ["用户每月都有新需求", "Founder 能持续提供互动或资源"], lowCostTest: "邀请 8–10 人参加两周付费试运行。", successSignal: "多数参与者愿意续费。", failureSignal: "参与度低或价值只在首次使用出现。", timeToTest: "2–3 weeks" },
  "content-business": { why: "能通过长期表达建立信任，并为多种收入方式积累受众。", marketSupport: "有持续信息需求的细分领域适合内容切入。", risk: "变现周期不确定，稳定创作需要持续时间。", tradeOff: "资产可长期积累，但短期收入较弱。", couldGoWrong: "内容有浏览量，却没有形成目标受众或购买行为。", assumptions: ["Founder 能稳定创作", "主题具有持续关注需求"], lowCostTest: "连续发布 5 条同一主题的高价值内容并设置行动入口。", successSignal: "出现目标用户订阅、咨询或下载。", failureSignal: "互动来自非目标人群，且没有下一步行为。", timeToTest: "2 weeks" },
  "brand-partnerships": { why: "可把专业影响力或受众关系转化为高客单合作。", marketSupport: "品牌需要可信的细分受众和可衡量的内容表现。", risk: "高度依赖既有受众、案例和外部预算。", tradeOff: "单次收入可能较高，但控制力和稳定性较低。", couldGoWrong: "合作机会零散，或品牌要求与 Founder 定位冲突。", assumptions: ["已有明确受众或专业影响力", "合作结果可以被证明"], lowCostTest: "制作一页合作提案并联系 3 个高度匹配的品牌。", successSignal: "获得具体需求沟通或试合作邀请。", failureSignal: "品牌认可内容但认为受众或案例不足。", timeToTest: "1–2 weeks" },
};
