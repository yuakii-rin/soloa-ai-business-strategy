# Soloa Phase 1 — Product Polish Spec

> Status: Audit specification only  
> Scope: Visual, UX, responsive, and report polish. No product-logic changes, new modules, APIs, chart libraries, animation libraries, authentication, database, or payments.

## 1. Executive Summary

Soloa already has a coherent product thesis, restrained color language, a useful bilingual model, transparent evidence labels, and a complete Home-to-Launch decision flow. The polish gap is not missing functionality; it is that too much of the product is presented as equally important form fields, cards, and paragraphs. This makes a thoughtful decision product read like a traditional administration dashboard.

Phase 1 Product Polish should convert every module into a repeatable editorial decision rhythm:

1. **Conclusion** — one sentence that answers “what should I understand now?”
2. **Visual Summary** — 3–6 scannable signals, scores, comparisons, or statuses.
3. **Decision / Action** — one dominant next action.
4. **Supporting Detail** — evidence, assumptions, counterpoints, edit fields, and methodology behind disclosure.

The recommended direction is **calm editorial intelligence**: warm-neutral canvas, ink-led typography, restrained green as a decision accent, fewer bordered containers, broad but deliberately structured layouts, strong Chinese reading typography, and compact English labels. It should feel closer to a premium strategy publication with working controls than to an analytics dashboard.

The existing data model and product logic are sufficient. Most improvements can be achieved by reordering, grouping, shortening, and restyling existing content with current React components and CSS.

### Audit evidence and limits

- Reviewed the requested product vision, specification, IA, design system, principles, app routes, shared components, Home/Explore/Path/Brand/Launch feature files, Report files, and global styles.
- Captured the six requested routes at 375, 768, 1280, 1440, and 1600 px (30 states total).
- The active browser contained no completed Home project. Home onboarding and Report were visually inspectable; Explore, Path, Brand, and Launch correctly displayed dependency empty states. Their populated-state recommendations below are therefore grounded in their rendered component structure and styling, not claimed as screenshot-verified interaction behavior.
- Screenshot review cannot establish full WCAG 2.2 AA compliance, keyboard order, screen-reader announcements, saved-state recovery, or print pagination with real long-form data. These require implementation QA.

## 2. Current UX Problems

### P0 — The product has no consistent “answer first” layer

Most populated pages begin with context metrics, explanatory copy, or editable structures before stating the conclusion. Users must interpret the interface to discover the recommendation. Report does this better in individual sections, but still spreads the final story across ten equal-weight chapters.

**Required change:** every module starts with a Decision Header containing one conclusion, one status, up to three supporting signals, and one next action.

### P0 — Cards are the default container rather than a meaningful object type

Cards wrap summaries, forms, metrics, messages, comparison content, and ordinary paragraphs. This fragments reading, multiplies borders/radii, and makes all information appear equally important.

**Required change:** reserve cards for discrete, repeatable objects or actionable summaries. Use editorial sections, ruled rows, split layouts, tables, and disclosure panels for the rest.

### P0 — Dense bilingual content weakens scanability

English labels, Chinese explanations, helper text, status labels, and long values often compete at the same visual level. Chinese body text is readable but long lines and repeated explanations slow scanning.

**Required change:** English names the object; Chinese explains the implication. Do not repeat meaning. Keep visible Chinese summaries to 1–2 lines; move rationale and edit guidance into disclosure.

### P1 — Large screens are broad but not compositionally used

At 1440–1600 px, the 232 px sidebar is reasonable, but onboarding content occupies a relatively narrow left column and leaves an unstructured right/bottom field. Width exists without a grid that assigns it purpose.

**Required change:** use a 12-column content grid and deliberate summary/detail splits. Do not simply stretch prose or leave unused space.

### P1 — Responsive behavior is mostly stacking and horizontal navigation

The mobile Home state is legible and has no horizontal page overflow, but the horizontally scrolling module navigation clips later destinations and competes with the page title. Many desktop grids collapse to one long mobile stack, which preserves content but not priority.

**Required change:** mobile must reorder by decision importance, use a compact module switcher or five-step progress navigation, make the primary action full-width/sticky only when useful, and collapse secondary evidence by default.

### P1 — Feedback is present but visually fragmented

Progress bars, badges, InfoBox messages, local-save copy, readiness tags, and stale states use different placements. Success is often conveyed as another bordered block instead of a clear state change.

**Required change:** define one status/feedback grammar for Saving, Saved, Incomplete, Ready, Needs Review, Outdated, and Error.

### P1 — Report has an editorial foundation but mirrors the application too closely

The cover, chapter numbering, timeline, print rules, and wide typography are strong. However, ten equal chapters, empty chapter placeholders, nine score bars, and application components make it feel like a styled export rather than a concise, authored Strategy & Launch Report. On 375 px it becomes a very long document with undersized dense score content.

**Required change:** reduce the main narrative to an executive decision story; move evidence and exhaustive scores to an appendix. Never print empty chapters as full sections.

## 3. Global Visual Direction

### Design concept: Calm Editorial Intelligence

- **Modern:** decisive hierarchy, asymmetric editorial composition, native-feeling controls.
- **Calm:** warm neutral page, low-contrast rules, limited semantic color, no glowing or decorative AI styling.
- **Editorial:** strong headlines, compact labels, readable measure, section numbers, captions, pull conclusions.
- **Intelligent:** make comparisons, uncertainty, founder fit, risk, and decisions visually explicit.
- **Premium but accessible:** generous structure, not gratuitous whitespace; high legibility; restrained material treatment.
- **International and human:** English taxonomy with concise Chinese interpretation; no mechanical translation.

### Surface rules

- Page canvas remains warm neutral; primary reading surfaces may be white.
- Use borders mainly as rules and table separators, not boxes around every block.
- Default section has no surrounding card.
- Use radius 6–10 px for controls and compact objects; 12–14 px only for large interactive summaries or empty states.
- No gradients except an optional near-imperceptible tonal wash on Report cover; default recommendation is solid color.
- Accent green communicates selection, progress, and primary action. It must not color ordinary decoration.
- Semantic colors always pair with text/icon/pattern, never color alone.

## 4. Information Hierarchy Rules

### Page hierarchy

1. **Module eyebrow:** module name + state, 12–13 px.
2. **Decision title:** the current conclusion, not a generic page description.
3. **Decision support:** up to three concise signals.
4. **Primary action:** exactly one dominant action per viewport.
5. **Visual summary:** metrics/comparison/ranking/timeline.
6. **Working sections:** editable content.
7. **Evidence/method:** expandable by default.

### Content budgets

- Page lead: maximum 80 Chinese characters or two lines at 1280 px.
- Summary finding: maximum 56 Chinese characters before disclosure.
- Card description: maximum two lines.
- Visible metric set: 3–6 items; do not use metric cards for long prose.
- Visible recommendation reasons: maximum three.
- Lists: show top three; place the rest behind “View all N”.
- Evidence / Counterpoint / Assumption / methodology: collapsed by default unless the item is low-confidence or blocks a decision.

### Progressive disclosure states

- **Always visible:** conclusion, confidence, implication, risk that changes the decision, next action.
- **Visible on selection:** score rationale, trade-off, editable fields related to the active choice.
- **Collapsed:** raw evidence, counterpoints, all assumptions, all validation questions, secondary alternatives, methodology.
- **Appendix only in Report:** exhaustive scores, full evidence lists, detailed assumptions, edit history.

## 5. Typography System

Use the existing system font stack; do not add a font dependency in this phase.

| Role | Desktop | Mobile | Weight | Line height | Use |
|---|---:|---:|---:|---:|---|
| Display / Report cover | 64–96 | 42–52 | 620–680 | 0.98–1.05 | Report title only |
| Page decision title | 42–56 | 32–38 | 620–680 | 1.08–1.15 | One per page |
| Section title | 26–34 | 23–28 | 600–650 | 1.18–1.25 | Major working sections |
| Subsection / object title | 18–22 | 18–20 | 600–650 | 1.3 | Cards, table groups |
| Chinese body | 16–17 | 16 | 400–500 | 1.7–1.8 | Explanations and conclusions |
| English UI body | 15–16 | 15–16 | 450–560 | 1.5–1.6 | Controls and short copy |
| Label / eyebrow | 12–13 | 12–13 | 600–700 | 1.35 | English taxonomy/status |
| Caption / metadata | 12–13 | 12 | 450–560 | 1.5 | Source, dates, secondary notes |

Rules:

- Chinese reading width: 32–40 Han characters; never stretch paragraphs across a wide content column.
- English reading width: 55–70 characters.
- Use `font-variant-numeric: tabular-nums` for scores, prices, hours, and dates.
- Tight negative letter spacing is limited to display/page titles; Chinese body uses normal tracking.
- Avoid uppercase for Chinese and for long English labels. Uppercase may be used only for short Report metadata.

## 6. Layout and Grid

### Global shell

- Sidebar: 224–232 px at 1280–1600; preserve current proportion.
- Main content max width: 1360 px excluding sidebar.
- Desktop horizontal padding: 48 px at 1280, 56–64 px at 1440–1600.
- Tablet padding: 24–32 px.
- Mobile padding: 16–20 px.
- Base desktop grid: 12 columns, 24 px gutter.
- Tablet grid: 8 columns, 20–24 px gutter.
- Mobile grid: 4 columns, 16 px gutter.

### Standard page compositions

- **Decision header:** 7–8 columns for conclusion, 4–5 columns for status/progress/primary action.
- **Summary/detail:** 7/5 or 8/4 split; summary must not become a narrow prose card.
- **Form/edit:** 8-column primary form + 4-column contextual summary at wide sizes; the context becomes a top summary on tablet/mobile.
- **Comparison:** full 12 columns.
- **Readable narrative:** maximum 760 px, aligned to the grid rather than centered without context.

### Vertical rhythm

- Page top to decision header: 48–64 px desktop; 24–32 px mobile.
- Decision header to first summary: 32–40 px.
- Major sections: 64–80 px desktop; 44–56 px mobile.
- Section title to content: 20–28 px.
- Related rows/fields: 12–20 px.
- Do not use a 48 px gap indiscriminately between every component.

## 7. Component Reduction Plan

### Keep and strengthen

- `Button`, `Badge`, `Tag`, fields, `ProgressIndicator`, `ScoreBar`, `ComparisonTable`, `EmptyState`.
- `ExpandableDetails` as the canonical detail disclosure.
- `InsightSummary`, renamed conceptually as the reusable Decision Summary pattern.

### Merge or narrow usage

- Merge duplicate global and UI empty-state treatments into one canonical Empty State.
- Treat `InfoBox` as feedback/caution only; do not use it for ordinary explanatory content.
- Treat `MetricCard` as a compact numeric/status cell. Long Business Idea, Goal, Positioning, and Recommendation values become summary rows, not metric cards.
- `Card` is limited to discrete repeatable records, selected recommendation, or self-contained editable object.
- Replace many `Card > form grid` wrappers with borderless Field Groups separated by section rules.
- Consolidate status badge language into a single status map.

### Target reduction

- Reduce visible bordered card count on populated module pages by at least 35%.
- No nested card visual treatment.
- No more than one card grid per section.
- A page may use a single large summary surface, but ordinary sections should rely on layout and typography.

## 8. Data Visualization Patterns

No chart library is required. Implement with semantic HTML, current components, and CSS.

| Pattern | Use when | Soloa application | Rules |
|---|---|---|---|
| Metric Cards | 3–6 short, comparable values | budget, weekly hours, readiness count, price range | numeric/status only; no paragraph values |
| Score Bars | comparing one item across a small number of dimensions | selected Path strengths/risks, Founder Fit | show value + label; group positive vs burden dimensions; maximum six visible, rest expandable |
| Comparison Tables | exact repeated comparison | business models, channels, pricing scenarios | highlight recommended column/row; sticky headers desktop; structured rows or horizontal scroll mobile |
| Quadrant Matrix | two meaningful axes create a decision | Explore opportunities: Evidence × Founder Fit | label axes and items directly; provide equivalent ranked list; avoid decorative dots |
| Ranked List | order is the main insight | top opportunities, Path recommendation order, channels | rank + reason + confidence + action; show top three first |
| Timeline | sequence and timing matter | Home steps, Launch 30-Day Plan, Report milestones | one primary outcome per step; mobile vertical, desktop horizontal or 4-column |
| Progress Ring or Progress Bar | finite completion is meaningful | Home setup and module readiness | prefer bar for multi-step linear setup; ring only for compact readiness summary, never as decoration |
| Risk Map | likelihood/impact changes action | Launch and Path risks | 2×2 or 3×3 CSS grid; include text list and mitigation; directional, not false precision |
| Decision Flow | the user must understand gates | Home → Explore → Path → Brand → Launch; validation Continue/Adjust/Stop | 3–5 nodes, explicit current state, no decorative connectors |
| Do / Don’t | paired usage guidance | Brand Guide, claims, tone, visual usage | two aligned lists; direct examples; avoid generic advice |
| Expandable Details | detail supports but should not lead | evidence, counterpoint, assumptions, score rationale, validation questions | closed by default; show item count/status; deep-link/focusable summary |

Accessibility requirements for every visual pattern:

- Include a text title and one-sentence interpretation.
- Preserve logical DOM order.
- Do not encode meaning by color or position alone.
- Use real table markup for tables and `aria` labels for progress.
- Provide a list/table equivalent for matrices and risk maps.

## 9. Interaction and Feedback

### Canonical feedback model

- **Saving:** inline spinner + “Saving locally…”; never replace the action label with generic “Loading”.
- **Saved:** subtle check + timestamp/message for 2–4 seconds, then persistent quiet “Saved locally”.
- **Incomplete:** neutral status with the one missing requirement that blocks progress.
- **Ready:** green status + next action, not a celebratory modal.
- **Needs Review:** amber status + changed upstream input and affected sections.
- **Outdated:** persistent banner at the affected page top; name the source change and offer Review/Keep edits.
- **Error:** field-level message plus page summary only when multiple errors exist; preserve input.

### Actions

- One primary button per decision area.
- Secondary actions use outline/quiet treatment.
- Reset/destructive actions are separated from Save and require confirmation when user edits would be lost.
- Mobile bottom action bar is allowed only for multi-step Home and final confirm actions; it must not obscure content.
- Replace decorative hover motion with 120–180 ms color/border transitions; respect reduced motion.

### Empty states

- State why the page is unavailable.
- Show the single prerequisite and direct action.
- Optionally show a 3-step mini flow to explain dependency.
- Avoid a large empty canvas after a small box on desktop; the empty state should occupy a purposeful 7–9 column composition with a contextual preview or dependency map only if useful.

## 10. Responsive Rules

### 375 px

- Mobile header is 56 px; replace the clipped horizontal nav with a compact current-module control plus a five-step accessible module sheet, or a two-row five-step strip that shows all destinations without truncation.
- Page title 32–38 px; body remains 16 px minimum.
- All summary grids become priority-ordered lists, not automatic source-order stacks.
- Primary action full-width when it advances the flow.
- Tables use a deliberate card-row conversion for 3 or fewer compared items; otherwise horizontal scroll with frozen first column and visible cue.
- Matrices show the ranked list first; the matrix may appear below or inside disclosure.
- Evidence closed by default.
- Report uses a compact screen-reading layout and avoids nine tiny score bars.

### 768 px

- Treat as tablet, not large mobile.
- Use 8-column grid and 2-column summary regions where content remains readable.
- Navigation may be a compact top rail with all five modules visible.
- Forms use 2 columns only for short paired controls; long text remains full width.
- Comparison tables remain tables when at least 640 px is available.

### 1280 px

- Sidebar + 12-column workspace.
- Decision header uses split layout.
- Two-column editing layouts are allowed, but primary narrative stays 7–8 columns.
- Comparison and timelines use full width.

### 1440 px

- Increase gutters and use 8/4 summary/detail splits.
- Do not increase paragraph measure.
- Report content may reach 1200–1280 px with strong column divisions.

### 1600 px

- Cap the reading composition; use extra width for contextual summary, comparisons, and intentional margins.
- Never stretch cards merely to fill width.
- Sidebar remains fixed size; content max width prevents a “floating small dashboard in a huge canvas” effect.

### Verified baseline observations

- No page-level horizontal overflow was observed at the five requested widths.
- Home is legible at 375 px, but the module navigation visibly clips later destinations.
- Home at 1600 px leaves significant unstructured space and separates progress from the core onboarding content.
- Report adapts without horizontal overflow, but its mobile output is excessively long and makes dense score content difficult to scan.

## 11. Home Polish

### Goal

Make Guided Setup feel like a focused six-step conversation with a visible outcome, not a long form.

### Proposed structure

1. **Compact module header:** “Home · Founder Context” + `Step N of 6`.
2. **Step title:** action-oriented, one sentence.
3. **Why it matters:** one short Chinese line, not a paragraph.
4. **Fields:** only this step’s required decisions.
5. **Live context rail:** at desktop, shows captured Idea / Capacity / Constraint / Goal; on mobile, a collapsed “Your context” summary above the action.
6. **Footer action:** Back, Continue/Review, quiet save state.

### Step content rules

- Welcome: reduce to a concise promise, three outputs, and local-first note behind a short privacy disclosure.
- Business Idea: lead with Problem / Audience / Proposed Value; place category and uncertainty below.
- Founder Profile: skills and assets first; compress preference explanations.
- Goals: pair income target with timeframe; visually flag feasibility tension without judging.
- Working Style: group choices into Visibility, Delivery, Operations, and Market; use concise binary choices.
- Review: replace three equal cards with one Founder Snapshot, one Constraints strip, and one “Ready for Explore” decision panel.

### Visual patterns

- Progress bar, not ring.
- Summary metrics for Weekly Hours / Budget / Revenue Goal.
- Ranked constraint list, maximum three visible.
- Decision flow preview for what Explore will use.

### Acceptance detail

- Any step’s purpose and current progress are understandable in three seconds.
- No step exposes more than one long-text field or six simple choices without grouping.
- Review fits its key conclusion and next action within the first desktop viewport.

## 12. Explore Polish

### Goal

Turn research output into a clear opportunity judgment with traceable evidence.

### Proposed page order

1. **Explore Verdict:** “Worth researching / Weak signal / Needs evidence” plus confidence and next test.
2. **Opportunity Matrix:** Evidence × Founder Fit.
3. **Top 3 Opportunities:** ranked list with reason, confidence, and risk.
4. **Market / Customers / Competition:** concise visual summaries.
5. **Evidence Appendix:** expandable records.

### Section changes

- Overview: remove long-value metric cards for Business Idea and Target Market; use one context line plus compact Budget/Hours metrics.
- Market: show three conclusions as ruled rows. Each row contains Type, conclusion, confidence, implication; Evidence/Counterpoint/Assumption are collapsed.
- Customers: use a comparison table with Jobs, Pain, Current Alternative, Trigger, Barrier. Open one priority segment by default only when it drives the recommendation.
- Competition: retain the comparison table; add a one-line “open gap” conclusion above it. Separate status quo behavior as a competitor row.
- Opportunities: matrix first, ranked list second. Keep Save/Question/Dismiss as secondary actions and visually separate reaction from business-model selection.
- Founder Fit: show Skills / Time / Budget as three short score bars plus one explicit mismatch; avoid a paragraph-only explanation.

### Default disclosure

- Fact/Interpretation/Assumption remains visible as a compact badge.
- Supporting Evidence, Counterpoint, raw source notes, and full reactions are collapsed by default.
- Automatically open detail when confidence is Low or a counterpoint changes the top opportunity.

## 13. Path Polish

### Goal

Make the recommended business model understandable in three seconds while preserving transparent comparison.

### Proposed page order

1. **Recommended Path hero:** model, overall fit, one-sentence why, main risk, primary action.
2. **Best Fit / Alternative / Not Yet:** ranked three-row decision stack, not three equal cards.
3. **Trade-off snapshot:** Demand, Founder Fit, Speed to Test, Cost, Complexity, Risk.
4. **All seven models:** comparison table.
5. **Validation gate:** top three questions, full list expandable.

### Seven-model comparison

- Do not display seven full cards simultaneously.
- Desktop: table with models as rows and core dimensions as compact cells; allow sorting/highlight by recommended.
- Tablet/mobile: ranked model list; selecting a model opens its score details.
- Show six decision-driving dimensions initially. Profit Potential, Scalability, Time Required, and full rationale remain in detail when not decisive.

### Scores, risk, and trade-offs

- Score bars use consistent direction language; dimensions where lower is better (Cost, Complexity, Risk) must not look like “more is better”. Label as burden or invert the display (“Low cost”, “Low risk”).
- Add a small Risk Map for likelihood × impact of the selected path.
- Trade-offs use paired “Gain / Give up” rows.
- Recommended, Alternative, and Not Yet use distinct hierarchy, not only badges.

### Validation

- Default: three highest-risk questions + owner/action.
- Expand: all questions, rationale, failure conditions, score methodology.

## 14. Brand Polish

### Goal

Make Brand feel like a credible starter brand output and editing studio, not a collection of textareas.

### Proposed page order

1. **Brand Snapshot:** name, positioning line, tagline, personality keywords, ready state.
2. **Foundation:** five keyword-led strategy rows.
3. **Messaging:** hierarchy and examples.
4. **Visual Direction:** palette, typography specimen, photography principles.
5. **Starter Brand Kit:** polished, share-ready usage sheet.
6. **Detailed edits:** progressive disclosure.

### Section changes

- Foundation: each field displays a 2–5 word keyword and one-sentence explanation. Full editing opens inline.
- Messaging: order as Promise → Value Proposition → 3 Message Pillars → Proof → Tagline → Example Copy. Make one selected tagline visually dominant; keep other directions secondary.
- Voice & Vocabulary: show tone as paired scales or keyword chips with behavior examples, not a dense textarea.
- Visual Direction: preserve palette and type sample; show photography as Subject / Light / Composition / Avoid using Do/Don’t.
- Logo Direction: clearly label as conceptual text guidance. Do not display fake symbol placeholders as if they are brand assets.
- Brand Guide: use Do/Don’t for logo, imagery, language, and claims. Put editing controls behind an Edit Guide action.

### Starter Brand Kit output

The default view should resemble a compact brand sheet: wordmark text treatment, tagline, positioning, color roles, typography hierarchy, imagery principles, voice keywords, one homepage headline, one social bio, and Do/Don’t. It must remain honest about not being a final VI or trademark asset.

## 15. Launch Polish

### Goal

Turn the launch workspace into a small, explicit test plan with visible economics, sequence, and decision gates.

### Proposed page order

1. **Launch Decision:** first offer, readiness, largest risk, next action.
2. **Offer Snapshot:** Buyer / Problem / Offer / Format / Scope / Why now.
3. **Pricing Economics:** price range and cost breakdown.
4. **Channel Comparison:** exact comparison and selected roles.
5. **30-Day Timeline:** four weekly outcomes.
6. **Validation Decision:** Continue / Adjust / Stop signals.
7. **Detailed editing:** progressive disclosure.

### Section changes

- Overview: six metric cards are too many and include long text. Use one Launch Summary plus 3–4 compact metrics.
- First Offer: display a structured summary before editable fields. Included / Excluded becomes a paired boundary list.
- Pricing: show a CSS cost stack (materials/tools/platform/time) and price range; label all assumptions. Avoid implying a precise margin when inputs are directional.
- Channels: use a comparison table with Access, Cost, Feedback Speed, Founder Fit, Role. Show selected primary/secondary channels above the table.
- 30-Day Plan: use a four-step timeline. Each week shows Outcome, 2–4 key actions, Time, Cost, Done state; edit details on expand.
- Validation: default view is three strong decision lanes: Continue / Adjust / Stop. Assumptions, questions, metrics, and review fields are expandable/editable.
- Readiness: use one progress bar plus a checklist of only incomplete blockers. Do not repeat all six complete items as tags.

## 16. Report Polish

### Goal

Create a real shareable **Strategy & Launch Report** optimized for screen reading and print, not a complete application dump.

### Editorial architecture

**Cover**

- Soloa wordmark.
- Report type: `Strategy & Launch Report`.
- Project title and one-line idea.
- Founder, date, report status, selected path.
- Strong whitespace with one subtle rule/accent; no dashboard summary cards.

**Executive Decision — page/screen 2**

- The opportunity in one sentence.
- Recommended path + Founder Fit.
- First offer + test price.
- Primary channel.
- Largest risk.
- Next 30-day decision.

**Core narrative**

1. Founder & Constraints.
2. Opportunity & Market Evidence.
3. Path Decision & Trade-offs.
4. Brand Direction.
5. First Offer & Economics.
6. Launch Timeline.
7. Validation: Continue / Adjust / Stop.

**Appendix**

- Full score matrix.
- Evidence, counterpoints, and assumptions.
- Secondary opportunities/models/channels.
- Method/status notes.

### Content rules

- Do not repeat all application fields.
- Each chapter starts with a conclusion headline, followed by a visual summary, then detail.
- Empty chapters are omitted from the main narrative and listed once in a compact “Incomplete inputs” note.
- Limit main report to approximately 8–12 print pages with realistic content; appendix may extend.
- Show maximum six selected-path score bars in narrative; all nine go to appendix.
- Report status distinguishes Working Draft, Needs Review, and Ready to Share.

### Screen layout

- Independent white editorial canvas, max 1280–1360 px.
- Optional narrow chapter index on screens ≥1280 px; hidden for print and mobile.
- Screen chapters use 72–96 px spacing and strong rules.
- Mobile preserves conclusions and converts multi-column insight grids into ruled rows.

### Print rules

- A4 portrait default; deliberate page breaks at major chapters.
- Avoid a mandatory page break before every short section.
- Repeat report title/project in running header after cover; page number in footer.
- Ensure tables fit or move wide tables to appendix landscape pages only if necessary.
- Expand required appendix details for print; hide interactive affordances.
- Test long Chinese strings, five-color palette, channel table, and four-week timeline with realistic data.

## 17. Exact Files Likely to Change

No files in this list are changed by this specification. They are the likely implementation surface.

### Global shell and tokens

- `app/globals.css`
- `components/app-shell.tsx`
- `components/sidebar.tsx`
- `components/mobile-navigation.tsx`
- `components/page-header.tsx`
- `components/visual-synthesis.tsx`
- `components/visual-synthesis.module.css`
- `styles/ui.module.css`

### Shared UI

- `components/ui/card.tsx`
- `components/ui/metric-card.tsx`
- `components/ui/progress-indicator.tsx`
- `components/ui/score-bar.tsx`
- `components/ui/comparison-table.tsx`
- `components/ui/section.tsx`
- `components/ui/section-header.tsx`
- `components/ui/empty-state.tsx`
- `components/ui/info-box.tsx`
- `components/ui/button.tsx`
- `components/ui/badge.tsx`
- `components/ui/tag.tsx`
- Existing field components only where spacing/status feedback must be unified.

### Home

- `features/home/home-intake.tsx`
- `features/home/home-sections.tsx`
- `features/home/home.module.css`

### Explore

- `features/explore/explore-workspace.tsx`
- `features/explore/explore.module.css`
- `components/explore/analysis-card.tsx`
- `components/explore/opportunity-card.tsx`
- `components/explore/insight-actions.tsx`

### Path

- `features/path/path-workspace.tsx`
- `features/path/path.module.css`

### Brand

- `features/brand/brand-workspace.tsx`
- `features/brand/brand.module.css`
- `components/brand/strategy-field.tsx`
- `components/brand/color-palette.tsx`

### Launch

- `features/launch/launch-workspace.tsx`
- `features/launch/launch.module.css`
- `components/launch/channel-comparison.tsx`
- `components/launch/launch-week-card.tsx`

### Report

- `app/report/page.tsx`
- `features/report/report-workspace.tsx`
- `features/report/report.module.css`

Data, scoring, storage, and business logic files should remain unchanged unless implementation discovers a purely presentational view-model need. Do not change stored schemas as part of visual polish.

## 18. Implementation Order

### Wave 1 — Foundations

1. Lock typography, spacing, grid, content widths, borders, radii, and responsive tokens.
2. Define Decision Header, Summary Row, canonical Empty State, canonical feedback/status map, and Expandable Details behavior.
3. Restrict Card and Metric Card usage; update shared comparison/progress/score patterns.
4. Replace mobile navigation and verify all five modules at 375/768.

### Wave 2 — Decision flow

5. Home: step composition, live context, and scanable Review.
6. Explore: verdict, matrix/ranking, collapsed evidence.
7. Path: recommendation hero, ranked models, comparison, risk/trade-off.

### Wave 3 — Output quality

8. Brand: keyword foundation, messaging hierarchy, visual samples, Starter Brand Kit.
9. Launch: offer summary, pricing breakdown, channel table, timeline, validation lanes.

### Wave 4 — Report

10. Build the independent editorial Report architecture using the polished patterns.
11. Add print-specific pagination and appendix behavior.

### Wave 5 — QA

12. Populate one short and one long realistic bilingual project.
13. Test 375, 768, 1280, 1440, 1600 px; 200% zoom; keyboard; reduced motion; empty/incomplete/ready/outdated/error states; print/PDF.
14. Run a final card-count, text-length, contrast, target-size, overflow, and three-second scan review.

## 19. Acceptance Criteria

### Global

- Each populated page communicates its current conclusion, status, and next action within the first viewport at 1280 px and within the first 1.5 mobile viewports at 375 px.
- A five-second test participant can identify the module purpose; a three-second returning user can identify the current conclusion.
- Visible bordered cards are reduced by at least 35% without losing content or editability.
- No paragraph exceeds the defined reading measure.
- Chinese body is at least 16 px with 1.7 line height on mobile and desktop.
- Exactly one primary action is visually dominant per decision area.
- Empty, saving, saved, incomplete, ready, needs review, outdated, and error states use the canonical feedback model.
- No horizontal page overflow at 375, 768, 1280, 1440, or 1600 px.
- All five module destinations are discoverable without clipped labels at 375 px.
- Layouts at 1440/1600 use structured columns; they do not merely enlarge whitespace or stretch prose.

### Data and analysis

- Explore shows a verdict before details, a usable opportunity matrix/ranked equivalent, and collapsed evidence/counterpoints/assumptions.
- Path recommendation, alternative, main risk, and why are readable in three seconds.
- All score displays explain direction and avoid false precision.
- Launch presents pricing as assumptions and components, not a decorative metric set.
- Every matrix/map has a text or table equivalent.

### Module-specific

- Home Review summarizes Founder, Idea, Constraints, and readiness without three equal prose cards.
- Explore priority Customer and Opportunity are visually dominant.
- Path does not render seven full model cards simultaneously.
- Brand default output resembles a usable starter brand sheet before edit controls.
- Launch 30-Day Plan reads as a four-stage timeline at all sizes.
- Validation exposes Continue / Adjust / Stop before detailed fields.

### Report

- Cover, Executive Decision, seven core narrative chapters, and Appendix have distinct hierarchy.
- Empty data does not create full empty chapters.
- Main report does not copy every application field.
- Report is readable at 375 px and printable to A4 without clipped content, orphaned headings, or broken key objects.
- Print/PDF with realistic data stays approximately 8–12 narrative pages, excluding optional appendix.

### Accessibility verification

- WCAG 2.2 AA contrast for text, controls, status, and focus.
- Logical heading order and landmarks.
- Visible keyboard focus and usable disclosure/table controls.
- Primary touch targets are at least 44×44 px where practical.
- Save/status changes are announced without stealing focus.
- 200% zoom does not remove content or functionality.
- Reduced-motion preference removes nonessential transitions.

## 20. Out of Scope

- Changing product vision, Phase 1 modules, navigation names, or core user journey.
- Changing scoring logic, recommendation rules, dependency behavior, stored schemas, or local-first architecture.
- Adding Content, Learn, or any new business module.
- Adding AI/model APIs, real-time search, databases, authentication, payments, collaboration, social integrations, or analytics infrastructure.
- Adding chart or animation libraries.
- Generating logos, brand imagery, or final trademark assets.
- Adding decorative charts, gradients, animation, illustration, or visual complexity without decision value.
- Rewriting the existing product documents.
- Implementing Product Polish as part of this audit phase.

## Design Decisions Requiring Confirmation Before Implementation

Only the following design choices need product-owner confirmation; the rest of this specification can proceed as written:

1. **Mobile navigation:** compact current-module menu (cleaner) vs. always-visible five-step strip (more immediate journey context). Recommendation: compact current-module menu plus a small `N / 5` journey indicator.
2. **Report length:** concise 8–12 page narrative with appendix vs. exhaustive main report. Recommendation: concise narrative with appendix.
3. **Report screen index:** add a narrow sticky chapter index at ≥1280 px or keep a pure single-column reading surface. Recommendation: sticky index on screen only.
4. **Path score direction:** display Cost/Complexity/Risk as positive inversions (`Low cost`, `Low risk`) or preserve raw scale with explicit “lower is better”. Recommendation: positive inversions for summaries; raw scores in the detailed table.
5. **Home desktop context rail:** persistent live summary vs. summary shown only from Step 2 onward. Recommendation: visible from Step 2 onward to keep Welcome calm.
