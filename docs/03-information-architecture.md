# Soloa Information Architecture

## 1. Global Navigation

The global navigation uses English labels only and contains exactly five destinations:

- Home
- Explore
- Path
- Brand
- Launch

Content and Learn do not appear in Phase 1 navigation.

## Language Architecture

- Global navigation uses English only: Home, Explore, Path, Brand, and Launch.
- Page and section structure names use English.
- User-facing reading content is primarily Chinese, including explanations, guidance, prompts, and conclusions.
- When a professional term first appears, it may use the format `English Term｜中文解释`.
- Repeated appearances do not need to repeat both languages when the meaning is already established in context.
- Page URLs use English.
- Data fields and future code variables use English.
- Local JSON definitions support an English `label` and a Chinese `description`.
- Bilingual content is layered by function rather than duplicated as complete parallel translations.

Recommended future data shape:

```json
{
  "label": "Founder Fit",
  "description": "与你当前技能、时间和预算的匹配程度"
}
```

This example defines the documentation rule only. Phase 1 documentation does not create a JSON file.

## 2. Page Hierarchy

```text
Soloa
├── Home
│   ├── Business Idea
│   ├── Founder Conditions
│   ├── Founder Profile
│   ├── Constraints
│   └── Next Step
├── Explore
│   ├── Market
│   ├── Customers
│   ├── Competition
│   └── Opportunities
├── Path
│   ├── Path Comparison
│   ├── Recommended Path
│   ├── Alternative Path
│   ├── Not Yet
│   ├── Revenue Logic
│   ├── Pricing Direction
│   └── Validation Questions
├── Brand
│   ├── Foundation
│   ├── Messaging
│   ├── Visual Direction
│   └── Starter Brand Guide
└── Launch
    ├── First Offer
    ├── Pricing
    ├── Channels
    ├── 30-Day Launch Plan
    ├── Validation
    └── Risks
```

## 3. Module Structure

Each module is a top-level workspace with a visible module title, purpose statement, completion state, primary working area, contextual guidance, and a clear next action. Related sections remain inside the module rather than becoming additional global navigation items.

- **Home** establishes the project and founder context.
- **Explore** organizes opportunity analysis.
- **Path** supports model comparison and selection.
- **Brand** defines the starter brand system.
- **Launch** converts decisions into a bounded market test.

## 4. Page Sections

### Home

1. **Business Idea:** idea description and optional problem or audience framing.
2. **Skills and Assets:** relevant capabilities and existing advantages.
3. **Capacity:** weekly time, launch budget, and income goal.
4. **Working Preferences:** camera, inventory, one-to-one service, ongoing content, digital products, and international markets.
5. **Founder Profile:** editable synthesis of strengths and preferences.
6. **Constraints:** explicit practical limits and trade-offs.
7. **Next Step:** the next required action and link to Explore.

### Explore

1. **Analysis Overview:** decision question, current confidence, and key assumptions.
2. **Market:** boundaries, demand signals, maturity, and constraints.
3. **Customers:** segments, jobs, pain points, behaviors, triggers, and objections.
4. **Competition:** direct, indirect, substitute, and gap analysis.
5. **Opportunities:** prioritized opportunity statements and founder-fit implications.
6. **Evidence Review:** Fact, Interpretation, and Assumption records with Supporting Evidence, Counterpoint, and Confidence.
7. **Explore Summary:** implications passed to Path.

### Path

1. **Decision Context:** founder constraints and Explore summary.
2. **Comparison Table:** seven business models across nine scoring dimensions.
3. **Path Detail:** rationale, evidence, trade-offs, and risks for each model.
4. **Recommended Path:** primary recommendation and reasons.
5. **Alternative Path:** secondary option and switching conditions.
6. **Not Yet:** deferred paths and prerequisites.
7. **Revenue and Pricing:** Revenue Logic and Pricing Direction.
8. **Validation Questions:** critical uncertainties to resolve.
9. **Path Selection:** explicit user confirmation passed to Brand.

### Brand

1. **Foundation:** positioning, target audience, promise, differentiation, and personality.
2. **Messaging:** Tone of Voice, naming direction, Tagline, message hierarchy, and claims guidance.
3. **Visual Direction:** color, typography, Logo Direction, Photography Style, and basic usage rules.
4. **Starter Brand Guide:** consolidated, editable output with professional-design and trademark limitations.

### Launch

1. **First Offer:** MVP, buyer, problem, format, scope, and delivery.
2. **Pricing:** range, assumptions, inclusions, and test approach.
3. **Channels:** recommended acquisition and feedback channels.
4. **30-Day Launch Plan:** Week 1 through Week 4 outcomes and actions.
5. **Validation:** success criteria and evidence requirements.
6. **Risks:** demand, pricing, channel, delivery, credibility, and capacity risks.
7. **Decision Rules:** adjustment criteria and stop conditions.
8. **Launch Summary:** concise first-test brief.

## 5. Data Flow

```text
Home
  → Explore
    → Path
      → Brand
        → Launch
```

- Home provides the idea, Founder Profile, and Constraints.
- Explore combines those inputs with local reference data and analysis rules.
- Path uses Home constraints and Explore conclusions to compare business models.
- Brand uses the selected path, target audience, differentiation, and revenue logic.
- Launch uses the selected path and brand foundation to define the first offer and test.

Users can return to any earlier module and edit content. An upstream edit creates a new input revision. Dependent downstream results are marked outdated, the affected sections are identified, and synchronization occurs through confirmed regeneration. User-edited content is never silently overwritten.

## 6. User Flow

1. Start or resume a local Soloa project on Home.
2. Complete the minimum founder and idea inputs.
3. Review and edit Founder Profile and Constraints.
4. Move to Explore and review the analysis by evidence type.
5. Resolve or accept important assumptions.
6. Compare paths and select one deliberately.
7. Create and edit the starter brand direction.
8. Build the first offer and 30-day launch plan.
9. Return upstream whenever a premise changes.
10. Review synchronized downstream outputs before using the launch plan.

The global navigation remains available throughout. A user may inspect later modules before prerequisites are complete, but receives an explanatory empty state rather than fabricated results.

## 7. Cross-Module Dependencies

| Module | Required upstream data | Primary downstream consumers |
|---|---|---|
| Home | None | Explore, Path, Brand, Launch |
| Explore | Business idea, Founder Profile, Constraints | Path, Brand, Launch |
| Path | Home data, Explore summary | Brand, Launch |
| Brand | Selected path, target audience, differentiation | Launch |
| Launch | Selected path, brand foundation, validation questions | None |

Important dependency rules:

- A changed budget, available time, or working preference may affect Path and Launch.
- A changed customer segment or opportunity may affect Path, Brand, and Launch.
- A changed selected path invalidates dependent Brand and Launch recommendations.
- A changed brand message may affect the First Offer, Channels, and launch copy direction, but not historical Explore facts.

## 8. Persistent Data

The first version persists one local project record using local JSON definitions and `localStorage`. Persistent data includes:

- Idea and founder inputs.
- Founder Profile and Constraints.
- Explore claims, classifications, evidence, counterpoints, and confidence.
- Path scores, rationales, recommendations, and user selection.
- Brand foundation, messaging, visual direction, and human edits.
- Launch offer, pricing, channels, plan, validation criteria, risks, and decision rules.
- Module completion, record revisions, stale-state flags, schema version, and save timestamps.

There is no database, account, cloud sync, or multi-user state in the first version.

## 9. Navigation Rules

- Global navigation order is always Home, Explore, Path, Brand, Launch.
- Labels remain in English and are not abbreviated.
- The active module is visually distinct and programmatically identified.
- Navigation never creates a new project or discards edits.
- Users may move backward freely.
- Users may open a downstream module before completing prerequisites, but cannot generate misleading outputs.
- Forward calls to action follow the core sequence; back links return to the most relevant upstream section.
- Stale and incomplete modules show a restrained status indicator.
- No navigation entry is added for Content, Learn, settings, account, billing, or integrations in Phase 1.

## 10. Responsive Structure

Soloa is desktop-first and optimized for comfortable reading on Mac displays.

- **Wide desktop:** persistent global navigation, broad main workspace, and an optional contextual side panel. Comparison tables use the available width.
- **Standard desktop and tablet landscape:** compact navigation, single primary workspace, and contextual information below or in a dismissible panel.
- **Tablet portrait and mobile:** navigation becomes a clearly labeled menu or compact tab pattern; sections stack in reading order; tables become horizontal scroll regions or structured comparison groups.
- Primary actions remain reachable without covering content.
- Reading text maintains a sensible line length, while forms, evidence records, and tables may use wider containers.
- Responsive changes must preserve module names, content hierarchy, editability, evidence labels, and stale-state visibility.
- Responsive layouts must preserve the English-label and Chinese-explanation hierarchy without duplicating content or hiding essential Chinese guidance.
