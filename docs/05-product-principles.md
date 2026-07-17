# Soloa Product Principles

These principles govern Phase 1 product decisions. Each one is intended to be testable in specifications, interface copy, data behavior, and future implementation.

## 1. Analysis Over Collection

**Principle:** Analysis Over Collection

**Meaning:** More information is not automatically more useful. Soloa should turn limited, relevant inputs into implications and decisions.

**Product implication:** Explore prioritizes synthesis, trade-offs, and opportunity statements over feeds, link archives, or research volume.

## 2. Decision Support, Not Decision Replacement

**Principle:** Decision Support, Not Decision Replacement

**Meaning:** AI can organize evidence and explain options, but the founder owns consequential decisions.

**Product implication:** Recommendations include reasons and alternatives, and Path requires the user to select or edit the chosen direction.

## 3. Evidence Before Recommendation

**Principle:** Evidence Before Recommendation

**Meaning:** A recommendation is useful only when users can understand what supports it and what could make it wrong.

**Product implication:** Material recommendations show Supporting Evidence, Counterpoint, Confidence, and untested assumptions before a call to action.

## 4. Founder Fit Matters

**Principle:** Founder Fit Matters

**Meaning:** A promising market is not a good opportunity if the business model conflicts with the founder's resources or preferred way of working.

**Product implication:** Time, budget, skills, visibility, service, content, inventory, digital-product, and market preferences directly affect Path analysis.

## 5. Start Small

**Principle:** Start Small

**Meaning:** The first objective is learning, not completeness.

**Product implication:** Launch reduces the idea to the smallest credible first offer and a 30-day plan before recommending broader investment.

## 6. Local First

**Principle:** Local First

**Meaning:** The first version should work without accounts, servers, or cloud infrastructure.

**Product implication:** Static definitions use local JSON and the active project uses versioned `localStorage`, with clear disclosure that browser data may be lost if it is cleared.

## 7. No Unnecessary API

**Principle:** No Unnecessary API

**Meaning:** An external service must solve a validated user problem before it earns operational cost, privacy exposure, or complexity.

**Product implication:** The first version connects to no model, database, search, payment, social, image, or other external API.

## 8. One Clear Purpose Per Page

**Principle:** One Clear Purpose Per Page

**Meaning:** Users should understand what decision or task a page supports without interpreting a dense dashboard.

**Product implication:** Each module and section has one dominant outcome, limited primary actions, and progressive disclosure for secondary detail.

## 9. English Navigation Only

**Principle:** English Navigation Only

**Meaning:** Global module names remain stable and consistent across the product.

**Product implication:** Phase 1 navigation contains only Home, Explore, Path, Brand, and Launch, using exactly those English labels.

## 10. Calm, Focused Interface

**Principle:** Calm, Focused Interface

**Meaning:** Solo founders need clarity, not visual pressure or decorative proof of sophistication.

**Product implication:** Use strong hierarchy, readable type, restrained color, limited motion, broad desktop layouts, and few purposeful surfaces.

## 11. Explain the Why

**Principle:** Explain the Why

**Meaning:** Guidance builds trust when its reasoning is understandable.

**Product implication:** Inputs explain why they matter; scores and recommendations include concise rationales; next steps connect directly to identified constraints or evidence.

## 12. Test Before Scaling

**Principle:** Test Before Scaling

**Meaning:** Increased investment should follow observed customer behavior, not enthusiasm or polished planning.

**Product implication:** Launch defines validation evidence, success criteria, adjustment criteria, and stop conditions before expansion.

## 13. Human Editing Is Required

**Principle:** Human Editing Is Required

**Meaning:** Generated or simulated outputs are drafts shaped by incomplete inputs and rules.

**Product implication:** All meaningful outputs are editable, user changes are preserved, and regeneration never silently overwrites edited work.

## 14. Avoid False Precision

**Principle:** Avoid False Precision

**Meaning:** Early-stage business evidence rarely supports exact predictions.

**Product implication:** Use directional score scales, ranges, Low/Medium/High confidence, explicit assumptions, and scenario language instead of unsupported percentages or revenue forecasts.

## 15. Build for Low-Budget Users

**Principle:** Build for Low-Budget Users

**Meaning:** Recommendations must respect limited cash, time, specialist access, and tolerance for failed experiments.

**Product implication:** Prefer low-cost tests, accessible channels, small commitments, reusable work, and paths that match the founder's available capacity.

## 16. Bilingual by Design

**Principle:** Bilingual by Design

**Meaning:** The product is designed for Chinese-speaking users with an international product language, not translated after development.

**Product implication:** Navigation and core terminology remain in English, while Chinese provides explanation, guidance, and analysis.

## 17. Clarity Over Literal Translation

**Principle:** Clarity Over Literal Translation

**Meaning:** Bilingual copy should improve understanding instead of duplicating every sentence.

**Product implication:** Do not create line-by-line bilingual paragraphs. Use English labels and concise Chinese explanation.

## 18. Keep the Product Bounded

**Principle:** Keep the Product Bounded

**Meaning:** Soloa helps users make judgments and start; it does not operate an entire company or attempt to become an all-purpose entrepreneurship tool.

**Product implication:** Phase 1 ends with a first launch and validation plan. Ongoing operations, accounting, publishing, customer support, and broad business management stay outside scope.

## 19. Separate Knowledge Types

**Principle:** Separate Knowledge Types

**Meaning:** Users must know whether a statement is observed, inferred, or untested.

**Product implication:** Explore labels every material claim as Fact, Interpretation, or Assumption and presents confidence without implying certainty.

## 20. Preserve Dependency Integrity

**Principle:** Preserve Dependency Integrity

**Meaning:** A downstream recommendation is valid only for the upstream inputs that produced it.

**Product implication:** Changes in Home, Explore, Path, or Brand mark affected downstream outputs as outdated and require controlled synchronization.

## Phase 1 Technical and Scope Guardrails

The following limits apply across all five modules:

- Use local JSON and `localStorage` in the first version.
- Do not connect OpenAI, Gemini, Claude, or any other model API.
- Do not connect a database.
- Do not add login or registration.
- Do not add payments.
- Do not connect Xiaohongshu, Instagram, YouTube, or any other social-platform API.
- Do not provide real-time search.
- Do not provide image generation.
- Do not provide automatic logo generation.
- Do not provide multi-user collaboration.
- Do not build complex agents.
- Do not present AI as a substitute for user judgment.
- Keep global navigation, page structure, field labels, and core terminology in English while using Chinese for explanation, guidance, prompts, and conclusions.
- Do not duplicate complete bilingual paragraphs or use line-by-line mechanical translation.
- Do not add Content or Learn to Phase 1.
- Keep the eventual product suitable for GitHub and Vercel, but do not connect GitHub or deploy during the current documentation phase.
