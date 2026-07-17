export type ProjectStage = "home" | "explore" | "path" | "brand" | "launch";

export type ConfidenceLevel = "low" | "medium" | "high";

export type ScoreValue = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;

export type FounderPreferences = {
  showFace: boolean;
  inventory: boolean;
  oneToOneService: boolean;
  contentCreation: boolean;
  digitalProducts: boolean;
  internationalMarket: boolean;
};

export type Goals = {
  primary: string;
  timeframe: string;
  priority: string;
};

export type Constraints = {
  time: string[];
  budget: string[];
  operations: string[];
};

export type Founder = {
  name: string;
  experience: string;
  skills: string[];
  weeklyHours: number;
  budget: number;
  currency: string;
  revenueGoal: number;
  targetMarket: string;
  preferences: FounderPreferences;
};

export type BusinessIdea = {
  summary: string;
  category: string;
  problem: string;
  solution: string;
};

export type CustomerSegment = {
  name: string;
  needs: string[];
  painPoints: string[];
  buyingMotivation: string[];
};

export type Competitor = {
  name: string;
  type: string;
  pricing: string;
  positioning: string;
  strengths: string[];
  weaknesses: string[];
};

export type Opportunity = {
  title: string;
  description: string;
  evidence: string[];
  risk: string;
  confidence: ConfidenceLevel;
};

export type Market = {
  overview: string;
  customerSegments: CustomerSegment[];
  competitors: Competitor[];
  opportunities: Opportunity[];
  risks: string[];
  confidence: ConfidenceLevel;
};

export type BusinessModelType =
  | "handmade-products"
  | "digital-products"
  | "services"
  | "courses"
  | "membership"
  | "content-business"
  | "brand-partnerships";

export type BusinessModelScores = {
  Demand: ScoreValue;
  StartupCost: ScoreValue;
  TimeRequired: ScoreValue;
  ProfitPotential: ScoreValue;
  Scalability: ScoreValue;
  FounderFit: ScoreValue;
  SpeedToTest: ScoreValue;
  OperationalComplexity: ScoreValue;
  Risk: ScoreValue;
};

export type BusinessModel = {
  type: BusinessModelType;
  scores: BusinessModelScores;
  recommendation: string;
  pricing: string;
  validationQuestions: string[];
};

export type BrandFoundation = {
  positioning: string;
  audience: string;
  promise: string;
  personality: string[];
  tone: string[];
};

export type BrandMessaging = {
  story: string;
  valueProposition: string;
  tagline: string;
  keywords: string[];
  avoidWords: string[];
};

export type VisualDirection = {
  colorDirection: string;
  typography: string;
  logoDirection: string;
  photography: string;
  layout: string;
};

export type LaunchPlan = {
  offer: string;
  pricing: string;
  channels: string[];
  timeline: string[];
};

export type ValidationPlan = {
  successMetrics: string[];
  continueCriteria: string[];
  adjustCriteria: string[];
  stopCriteria: string[];
};

export type Project = {
  version: 1;
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  stage: ProjectStage;
  founder: Founder;
  businessIdea: BusinessIdea;
  goals: Goals;
  constraints: Constraints;
  market: Market;
  path: BusinessModel;
  brand: {
    foundation: BrandFoundation;
    messaging: BrandMessaging;
    visualDirection: VisualDirection;
  };
  launch: {
    plan: LaunchPlan;
    validation: ValidationPlan;
  };
};
