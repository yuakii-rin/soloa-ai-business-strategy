export type LaunchDecision = "ready" | "revision" | "not-ready";

export type FirstOfferDraft = {
  offerName: string;
  offerType: string;
  targetCustomer: string;
  coreValue: string;
  included: string;
  excluded: string;
  minimumViableScope: string;
  deliveryMethod: string;
  estimatedSetupTime: string;
  estimatedWeeklyDeliveryTime: string;
};

export type PricingDraft = {
  currency: string;
  materialCost: string;
  toolCost: string;
  platformCost: string;
  timeCost: string;
  estimatedTotalCost: string;
  pricingLogic: string;
  recommendedRange: string;
  minimumViablePrice: string;
  marginEstimate: string;
  pricingAssumptions: string;
};

export type ChannelsDraft = {
  primaryChannel: string;
  secondaryChannel: string;
  contentChannel: string;
  salesChannel: string;
  whyItFits: string;
  setupCost: string;
  timeRequirement: string;
  mainRisk: string;
  whatNotToUseYet: string;
};

export type LaunchWeek = {
  id: string;
  title: string;
  phase: string;
  goal: string;
  keyTasks: string;
  expectedOutput: string;
  timeEstimate: string;
  costEstimate: string;
  dependency: string;
  completed: boolean;
};

export type ValidationDraft = {
  keyAssumptions: string;
  validationQuestions: string[];
  successMetrics: string[];
  successSignal: string;
  adjustSignal: string;
  stopSignal: string;
  continueCriteria: string[];
  adjustCriteria: string[];
  stopCriteria: string[];
  reviewDate: string;
  nextDecision: string;
  decision: LaunchDecision;
};

export type LaunchDraft = {
  version: 1;
  updatedAt: string;
  firstOffer: FirstOfferDraft;
  pricing: PricingDraft;
  channels: ChannelsDraft;
  plan: LaunchWeek[];
  validation: ValidationDraft;
  lastUpdated: string;
};

export type ChannelComparison = {
  name: string;
  fit: string;
  cost: string;
  time: string;
  risk: string;
  notYetReason: string;
};
