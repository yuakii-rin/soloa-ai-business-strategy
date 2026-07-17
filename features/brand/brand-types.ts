export type BrandFoundationDraft = {
  brandName: string;
  targetAudience: string;
  positioning: string;
  brandPromise: string;
  differentiation: string;
  brandPersonality: string;
  brandPrinciples: string;
};

export type BrandMessagingDraft = {
  brandStory: string;
  valueProposition: string;
  taglineDirections: [string, string, string];
  selectedTagline: string;
  messagingPillars: string;
  toneOfVoice: string;
  wordsToUse: string;
  wordsToAvoid: string;
  homepageHeadline: string;
  socialBio: string;
  productDescription: string;
};

export type BrandColor = { name: string; hex: string; usage: string };

export type BrandVisualDraft = {
  colors: BrandColor[];
  typographyHeading: string;
  typographyBody: string;
  typographyAccent: string;
  logoWordmark: string;
  logoSymbol: string;
  logoLockup: string;
  photographySubject: string;
  photographyLighting: string;
  photographyBackground: string;
  photographyComposition: string;
  photographyEditing: string;
  photographyAvoid: string;
  layoutPrinciples: string;
  socialLookAndFeel: string;
};

export type BrandGuideDraft = {
  logoUsage: string;
  imageSelection: string;
  toneExamples: string;
  commonMistakes: string;
};

export type BrandKit = {
  version: 1;
  updatedAt: string;
  foundation: BrandFoundationDraft;
  messaging: BrandMessagingDraft;
  visualDirection: BrandVisualDraft;
  guide: BrandGuideDraft;
  ready: boolean;
  lastUpdated: string;
};
