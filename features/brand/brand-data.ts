import type { Project } from "@/types/project";
import type { BrandKit } from "./brand-types";

export const MODEL_LABELS: Record<Project["path"]["type"], string> = {
  "handmade-products": "Handmade Products",
  "digital-products": "Digital Products",
  services: "Services",
  courses: "Courses",
  membership: "Membership",
  "content-business": "Content Business",
  "brand-partnerships": "Brand Partnerships",
};

export const MAIN_RISKS: Record<Project["path"]["type"], string> = {
  "handmade-products": "人工与库存会限制利润和增长。",
  "digital-products": "产品价值可能不够具体，容易被免费内容替代。",
  services: "收入依赖个人时间，容易形成交付瓶颈。",
  courses: "制作投入较大，且需要信任与学习结果证明。",
  membership: "持续交付和用户留存压力较高。",
  "content-business": "变现周期不确定，稳定创作需要持续投入。",
  "brand-partnerships": "高度依赖既有受众、案例和外部预算。",
};

export function createDemoBrandKit(project: Project): BrandKit {
  const demo = project.brand;
  return {
    version: 1,
    updatedAt: "",
    foundation: {
      brandName: project.name || "小线团工作室",
      targetAudience: demo.foundation.audience || project.founder.targetMarket,
      positioning: demo.foundation.positioning || `为${project.founder.targetMarket}提供清晰、可执行的${project.businessIdea.category}方案。`,
      brandPromise: demo.foundation.promise || project.businessIdea.solution,
      differentiation: "用有限配色与固定规格控制成本，同时保留可触摸的手作质感。",
      brandPersonality: "克制：不夸大手作价值；温暖：强调日常使用感受；务实：清楚说明材质、尺寸与交付。",
      brandPrinciples: "真实呈现材质与工艺；优先日常可用性；不以稀缺感制造购买压力。",
    },
    messaging: {
      brandStory: demo.messaging.story || `${project.name || "这个项目"}源于对「${project.businessIdea.problem}」的持续观察。`,
      valueProposition: demo.messaging.valueProposition || project.businessIdea.solution,
      taglineDirections: [demo.messaging.tagline || "Make the next step clear.", "手作，刚好融入日常。", "Quiet craft for everyday spaces."],
      selectedTagline: "",
      messagingPillars: "日常实用：先说明使用场景；手作质感：展示真实工艺细节；轻松拥有：强调标准化带来的合理价格。",
      toneOfVoice: "Calm｜句子简短，不制造焦虑；Warm｜描述真实生活感受；Specific｜用材质、尺寸和场景替代空泛形容；Honest｜明确手作差异与限制。",
      wordsToUse: demo.messaging.keywords.join("、") || "清晰、务实、可执行",
      wordsToAvoid: demo.messaging.avoidWords.join("、") || "保证、完美、颠覆",
      homepageHeadline: "Made for quiet moments.",
      socialBio: "小批量钩织家居小物，用克制配色为日常增加可触摸的温度。",
      productDescription: "四件钩织杯垫套装，采用固定规格与耐看配色，小批量手工制作，适合日常使用与轻礼赠。",
    },
    visualDirection: {
      colors: [
        { name: "Warm Canvas", hex: "#F6F1E8", usage: "大面积背景，承托产品材质" },
        { name: "Paper White", hex: "#FFFFFF", usage: "卡片与文字内容底色" },
        { name: "Moss", hex: "#52624F", usage: "主品牌色、重点按钮" },
        { name: "Clay", hex: "#B66D4B", usage: "少量强调与手作细节" },
        { name: "Charcoal", hex: "#252824", usage: "正文与高对比信息" },
      ],
      typographyHeading: "system-ui / PingFang SC，Semibold；短标题、克制字距。",
      typographyBody: "system-ui / PingFang SC，Regular；正文保持舒展行距。",
      typographyAccent: "Georgia，仅用于少量英文 Tagline，不用于长正文。",
      logoWordmark: "以完整品牌名称为主，字形清楚、不过度装饰。",
      logoSymbol: "如未来需要，可从线团或编织结构提取抽象概念；当前不绘制图形。",
      logoLockup: "优先横向 Wordmark；社交头像暂用品牌名首字或纯文字占位。",
      photographySubject: "真实杯垫、线材纹理、手部使用场景与小型居住空间。",
      photographyLighting: "窗边柔和自然光，保留真实阴影。",
      photographyBackground: "米白、浅木色或低饱和家居表面。",
      photographyComposition: "单一主体、留出文案空间，近景展示针脚。",
      photographyEditing: "自然白平衡、轻微降低饱和度，不过度磨皮或锐化。",
      photographyAvoid: "高饱和滤镜、复杂道具、伪造生活场景、看不清材质的远景。",
      layoutPrinciples: `${demo.visualDirection.layout ? `${demo.visualDirection.layout}；` : ""}每屏只保留一个视觉重点，产品信息左对齐。`,
      socialLookAndFeel: "统一使用自然光产品近景、米白留白与深色文字；每张内容只讲一个材质或使用场景。",
    },
    guide: {
      logoUsage: "保留清晰留白，不拉伸、不加阴影、不与复杂照片直接叠放；当前示意不构成可注册商标。",
      imageSelection: "优先能看清材质、比例和实际使用场景的真实照片，避免只追求氛围却无法判断产品。",
      toneExamples: "推荐：‘小批量制作，每一组会有轻微手作差异。’ 避免：‘独一无二的完美艺术品。’",
      commonMistakes: "同时使用过多配色；用‘高级、治愈、匠心’代替具体价值；在小尺寸中使用复杂 Logo；照片滤镜不一致。",
    },
    ready: false,
    lastUpdated: "",
  };
}
