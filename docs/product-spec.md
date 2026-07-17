# Soloa Product Specification

## 1. Product positioning

Soloa is an AI-assisted business launch product for low-budget solo founders, independent creators, and one-person companies.

It helps a user move from a vague idea toward a practical first business launch by guiding them through five outcomes:

1. Understand their entrepreneurial conditions.
2. Analyze the market, users, and competition.
3. Compare and select a business model.
4. Establish a foundational brand.
5. Define the first launch and validation plan.

Soloa should support structured thinking and action. It is not positioned as a fully autonomous company-building agent.

## 2. Target users

- Low-budget individual entrepreneurs validating an early business idea.
- Independent creators turning skills, expertise, or an audience into a business.
- One-person companies that need a structured path from idea to market.
- Users who need practical guidance without enterprise software complexity or agency-level costs.

## 3. Core user problems

- The starting idea is vague, broad, or difficult to translate into action.
- The user is unsure whether their time, skills, budget, and risk tolerance fit the opportunity.
- Market, audience, and competitor research feels fragmented or overwhelming.
- Several business models appear possible, but trade-offs are unclear.
- The user needs a coherent starting brand without a large branding budget.
- The user does not know what to launch first or how to validate demand efficiently.

## 4. Phase 1 modules

Product navigation must be displayed in English and is limited to:

- **Home** — planned starting point and progress overview.
- **Explore** — planned market, user, and competitive exploration.
- **Path** — planned business model comparison and direction selection.
- **Brand** — planned foundational brand definition.
- **Launch** — planned first launch and validation planning.

This initialization stage does not implement these modules or their pages. It only establishes the project foundation and documentation.

## 5. Out of scope

The following are explicitly excluded from the current phase:

- Content
- Learn
- Authentication and user accounts
- Databases
- Payments
- Real-time search
- OpenAI, Gemini, Claude, or any other model API
- Social platform APIs
- Image generation
- Automatic logo generation
- Multi-user collaboration
- Complex agents
- Backend services
- Complete demo datasets
- Remote GitHub repository creation or connection
- Vercel deployment

These exclusions must not appear as partially implemented features, placeholder integrations, or installed SDKs.

## 6. Technical constraints

- Use Next.js, TypeScript, Tailwind CSS, App Router, and ESLint.
- Use npm for package management.
- Do not add shadcn/ui, Lucide, Recharts, Supabase, AI SDKs, or extra UI, charting, state-management, or service dependencies during initialization.
- Keep the application frontend-only; do not create API routes or backend services.
- Do not call paid or external APIs.
- Future AI behavior must initially use deterministic, simulated local results.
- Future demo/reference data must use local JSON files.
- Future user-entered data must be stored in browser `localStorage` until a later phase explicitly changes the architecture.
- Support Mac desktop use first, while maintaining basic responsive behavior for narrower screens.
- Product interface copy must be in English.
- Keep code modular and avoid oversized components.
- Do not develop all modules at once; each future module requires separate approval and implementation scope.

## 7. Suggested project structure

The current scaffold remains minimal. As approved features are added, use the following structure as a direction rather than creating empty folders in advance:

```text
app/
  layout.tsx
  page.tsx
components/
  layout/
  ui/
features/
  home/
  explore/
  path/
  brand/
  launch/
data/
  local/
hooks/
lib/
  storage/
types/
public/
docs/
```

Guidelines:

- Keep route entry files thin and move feature-specific logic into `features/`.
- Put shared application framing in `components/layout/`.
- Add shared interface primitives to `components/ui/` only when they are actually needed.
- Keep local JSON fixtures in `data/local/` and browser persistence helpers in `lib/storage/`.
- Avoid speculative folders, abstractions, and components before a feature needs them.

## 8. Delivery readiness

The project must remain suitable for:

- Local development with standard npm scripts.
- Future source management in a GitHub repository with a clear README.
- Future deployment to Vercel using the standard Next.js build process.
- A future public, shareable Vercel URL.

This phase initializes local Git only. It does not connect GitHub, configure a remote, deploy to Vercel, or produce a public URL.

## 9. Current-stage acceptance criteria

- A minimal Next.js project exists in the repository root.
- TypeScript, Tailwind CSS, App Router, and ESLint are configured.
- The default application surface remains a basic placeholder.
- Product and design documentation clearly protect the approved scope.
- No business module, backend, API integration, or optional product dependency is added.
- `npm run lint` and `npm run build` complete successfully.
- The development server can start locally with `npm run dev`.
- Local Git has an initial commit with the approved message.
