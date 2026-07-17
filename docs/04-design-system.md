# Soloa Design System

## 1. Design Direction

Soloa should feel modern, calm, intelligent, and encouraging. It should be premium but accessible: considered and trustworthy without appearing corporate, childish, or overly futuristic. The interface supports careful reading and decisions, so visual hierarchy and restraint take priority over decoration.

## 2. Brand Personality

- **Calm:** measured spacing, stable layouts, and low visual noise.
- **Intelligent:** clear reasoning, structured evidence, and precise language.
- **Encouraging:** constructive guidance without hype or forced positivity.
- **Independent:** designed for capable users who retain control.
- **Practical:** prioritizes legibility, action, and realistic constraints.

The product should never appear authoritative merely through visual polish. Confidence comes from transparent reasoning.

## 3. Layout Principles

- Give each page one clear purpose and one dominant content hierarchy.
- Use a broad desktop canvas; do not compress the entire product into a narrow article column.
- Separate input, analysis, and decision areas through spacing and headings before adding containers.
- Keep primary actions in consistent, predictable locations.
- Use progressive disclosure for supporting evidence and detailed rationale.
- Group related sentences into readable paragraphs. Do not place every sentence on its own line.
- Reserve dense layouts for comparisons that benefit from proximity.

## 4. Desktop-First Rules

- Design first for viewport widths from 1280 to 1512 pixels.
- Use a maximum application width near 1440 pixels with responsive outer margins.
- Allow main working areas to occupy approximately 960–1180 pixels when content requires it.
- Support two-column layouts only when the secondary column provides persistent decision context.
- Keep forms readable rather than stretching short controls across the full canvas.
- Preserve wide comparison tables instead of forcing them into card grids.

## 5. Mac Reading Considerations

- Optimize type rendering for modern macOS system fonts and high-density displays.
- Default to a 16-pixel minimum body size and comfortable line height.
- Keep long prose near 65–75 characters per line, while structured workspaces may be wider.
- Respect browser zoom and macOS increased-contrast and reduced-motion preferences.
- Ensure focus treatments are visible with keyboard navigation and do not depend on default browser styling alone.
- Avoid extremely light weights and low-contrast gray text that becomes fragile on bright displays.

## 6. Typography Principles

- Use a neutral, highly legible sans-serif as the primary family; prefer a system-oriented stack for performance and familiarity.
- Use weight, size, and spacing to create hierarchy; avoid decorative type as a substitute for structure.
- Limit routine weights to Regular, Medium, and Semibold.
- Use sentence case for headings, controls, and labels.
- Use tabular numerals for scores, budgets, prices, and comparison data.
- Use monospace only for data keys or technical values, not general interface copy.

## 7. Type Scale

| Token | Size / line height | Typical use |
|---|---:|---|
| Display | 40 / 48 px | Rare top-level product statement |
| H1 | 32 / 40 px | Module title |
| H2 | 24 / 32 px | Major page section |
| H3 | 20 / 28 px | Subsection or card title |
| Body Large | 18 / 28 px | Introductions and key explanations |
| Body | 16 / 24 px | Default reading and form content |
| Body Small | 14 / 20 px | Secondary information |
| Caption | 12 / 16 px | Metadata only; never primary content |

Body text must not fall below 16 pixels for primary reading.

## Bilingual Typography

- Establish a clear hierarchy between English labels and Chinese explanatory text while keeping both within one coherent typographic system.
- Use a legible Latin sans-serif and a compatible Simplified Chinese sans-serif with similar visual weight and proportion.
- Chinese body copy must not be smaller than the default 16-pixel body size.
- Use a shared, comfortable line height for mixed English and Chinese text; avoid visible baseline or rhythm changes between scripts.
- English headings may use tighter tracking and more compact line height than Chinese explanatory copy.
- Chinese explanations require generous line height, clear punctuation, and sufficient contrast for sustained reading.
- Do not let bilingual content consume twice the space through repeated translations. Distinguish roles instead: English names the element; Chinese explains it.
- Do not split Chinese paragraphs into many short lines or sentence fragments.
- On Mac desktop layouts, keep Chinese reading content at a comfortable width, generally around 30–40 Chinese characters per line when presented as prose.
- Separate bilingual hierarchy primarily through size, weight, spacing, and color contrast—not side-by-side columns.

## Copy Layout Rules

- Place the English label above the Chinese explanation when both are needed.
- Do not use long English headings in all caps.
- Keep Chinese explanations only as long as needed to support understanding or action.
- Do not present one English line followed by a complete Chinese translation of the same paragraph.
- Make the bilingual hierarchy immediately recognizable without crowding the interface.
- Keep related English terms and Chinese explanations visually connected through spacing.
- Buttons use English first; optional Chinese assistance must remain secondary and concise.

## 8. Spacing Scale

Use a 4-pixel base unit:

| Token | Value | Typical use |
|---|---:|---|
| 1 | 4 px | Tight icon or inline spacing |
| 2 | 8 px | Related control elements |
| 3 | 12 px | Compact internal spacing |
| 4 | 16 px | Default component padding |
| 5 | 24 px | Related groups |
| 6 | 32 px | Section subdivisions |
| 7 | 48 px | Major section separation |
| 8 | 64 px | Page-level rhythm |
| 9 | 96 px | Rare large desktop separation |

## 9. Grid

- Use a 12-column desktop grid.
- At 1440 pixels, use 32–48 pixel outer margins and 24-pixel gutters.
- Main forms typically span 6–8 columns.
- Reading content typically spans 6–7 columns.
- Tables and analytical comparisons may span 10–12 columns.
- Contextual side panels typically span 3–4 columns.
- On smaller screens, reduce to 8 columns for tablets and 4 columns for mobile.

## 10. Color Principles

- Use a warm or neutral near-white background and a dark neutral foreground rather than pure white and black everywhere.
- Select one restrained primary accent associated with clarity and progress, not generic “AI purple.”
- Use semantic colors consistently for success, caution, risk, information, and neutral states.
- Meet accessible contrast requirements in every state.
- Use gradients rarely and only when they communicate depth or focus; never as the default brand treatment.
- Never rely on color alone to distinguish Fact, Interpretation, Assumption, confidence, or status.

## 11. Surface and Border Rules

- Prefer open layout, whitespace, dividers, and subtle tonal changes over placing every section inside a card.
- Use a small hierarchy of surfaces: application background, primary work surface, and elevated temporary surface.
- Default borders are 1 pixel with low but sufficient neutral contrast.
- Stronger borders indicate focus, selection, or risk—not decoration.
- Shadows are subtle and reserved for floating or modal layers.
- Avoid nested bordered containers when headings and spacing can communicate grouping.

## 12. Radius Rules

- Small controls and labels: 6 pixels.
- Buttons and form fields: 8 pixels.
- Cards and panels: 10–12 pixels.
- Modals or major floating surfaces: up to 16 pixels.
- Do not use pill shapes for standard buttons, fields, or cards.
- Do not apply large radii indiscriminately.

## 13. Button Styles

- **Primary:** filled accent treatment for the single dominant action in a region.
- **Secondary:** neutral border or quiet surface for supporting actions.
- **Tertiary:** text or subtle treatment for low-emphasis actions.
- **Destructive:** explicit risk color and direct label; require confirmation when data loss is possible.
- **Icon button:** used only when the icon is standard and has an accessible name.

Buttons use clear verbs, minimum 44-pixel target height for primary interactions, visible hover and focus states, and a disabled state that remains legible. Loading states preserve the label or explain the action in progress.

## 14. Form Styles

- Place persistent labels above controls; placeholders are examples, not labels.
- Form labels may use an English primary label with concise Chinese helper text below it.
- Add short helper text only when it prevents a likely misunderstanding.
- Present units with numeric fields for time, money, and targets.
- Use radio controls for mutually exclusive choices and checkboxes for independent choices.
- Use switches only for immediate binary settings, not questionnaire answers.
- Show validation near the affected field and preserve the user's entry.
- Group related preference questions under descriptive headings.
- Indicate required fields in text and do not overuse them.
- Use generous text areas for idea descriptions and editable outputs.

## 15. Card Styles

Cards are used for discrete, repeatable objects such as opportunity records, evidence items, or business-model summaries. A card contains a clear title, necessary metadata, primary content, and limited actions. Avoid card grids for ordinary paragraphs, form sections, or every dashboard metric. Do not nest cards more than one level.

## 16. Status Labels

Supported labels include:

- Fact
- Interpretation
- Assumption
- Low Confidence
- Medium Confidence
- High Confidence
- Incomplete
- Ready
- Outdated
- Needs Review
- Selected
- Not Yet

Labels pair text with a restrained semantic treatment and, where useful, an icon. Confidence labels must never suggest mathematical precision that the evidence does not support.

## 17. Table and Chart Principles

- Prefer tables for exact comparisons across repeated criteria.
- Keep column headers visible in long desktop tables.
- Align numbers consistently and use tabular numerals.
- Provide concise rationales or expandable details for scores.
- Do not use charts when a sentence or small table communicates the result more clearly.
- If charts are used, include labels, units, accessible descriptions, and source context.
- Avoid 3D charts, decorative gauges, unlabeled radar charts, and excessive color series.
- On narrow screens, use horizontal scrolling with a clear cue or convert rows into structured comparison groups without losing meaning.

## 18. Icon Rules

- Use a single coherent outline icon family with consistent stroke weight.
- Standard interface icons may support navigation and actions but do not replace clear labels when meaning is uncertain.
- Use icons at 16, 20, or 24 pixels according to context.
- Do not use emoji as primary interface icons.
- Avoid ornamental icons that add no information.

## 19. Motion Principles

- Motion explains state change, hierarchy, or continuity; it is not decoration.
- Use short transitions of approximately 120–220 milliseconds for routine feedback.
- Avoid large parallax effects, looping ambient motion, celebratory interruptions, and animated dashboards.
- Do not delay access to content for entrance animations.
- Respect `prefers-reduced-motion` and provide functionally equivalent static states.

## 20. Accessibility

- Meet WCAG 2.2 AA contrast and interaction requirements.
- Support keyboard-only navigation with logical focus order and visible focus indicators.
- Use semantic headings, landmarks, labels, descriptions, and table markup.
- Maintain a minimum 44-by-44-pixel target for primary touch interactions where practical.
- Announce save, error, stale-data, and regeneration states without stealing focus unnecessarily.
- Provide text equivalents for icons and visual data.
- Do not use color, motion, or spatial position as the only carrier of meaning.
- Support zoom to 200 percent without loss of content or functionality.

## 21. Responsive Rules

- Preserve content hierarchy and module names at every size.
- Collapse secondary navigation before reducing readable type.
- Stack form groups and side panels below the main content on narrow screens.
- Keep primary actions visible but avoid overlays that obscure fields or evidence.
- Allow analytical tables to scroll horizontally when transformation would harm comparison.
- Avoid hiding evidence, counterpoints, or confidence merely to simplify mobile layouts.
- Use 16-pixel minimum horizontal page padding on mobile, 24 pixels on tablet, and 32–48 pixels on desktop.

## 22. Visual Anti-Patterns

Do not use:

- Cheap AI-purple styling.
- Excessive gradients.
- Excessive rounded cards.
- Tiny body text.
- A narrow desktop content area.
- Emoji as primary interface icons.
- Overly decorative dashboards.
- Too many animations.
- Every sentence displayed on a separate line.
- Full English and Chinese paragraphs repeated side by side or line by line.
- Glowing borders, sci-fi grids, or chatbot theatrics as default AI signifiers.
- Dense walls of equal-weight controls.
- Low-contrast gray-on-gray content.
- Unexplained scores or charts designed mainly to look impressive.
