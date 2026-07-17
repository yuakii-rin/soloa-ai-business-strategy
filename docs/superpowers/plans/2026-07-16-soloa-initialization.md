# Soloa Initialization Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Initialize a minimal, locally runnable Soloa Next.js project with foundational documentation and a first Git commit.

**Architecture:** Use the standard Next.js App Router scaffold as the only application surface. Keep the generated placeholder page, record product and design constraints in focused Markdown documents, and avoid business modules, APIs, demo data, and optional dependencies.

**Tech Stack:** Next.js, TypeScript, Tailwind CSS, App Router, ESLint, npm, Git

## Global Constraints

- Product name is Soloa.
- Phase 1 navigation is limited to Home, Explore, Path, Brand, and Launch, but none of those business pages will be built in this stage.
- Do not install shadcn/ui, Lucide, Recharts, Supabase, AI SDKs, or additional UI, charting, and state-management dependencies.
- Do not create a backend, connect APIs, create full demo data, deploy to Vercel, or connect a remote GitHub repository.
- Persist future demo content in local JSON and future user-entered data in localStorage.
- Keep only the basic Next.js placeholder surface.

---

### Task 1: Initialize the application scaffold

**Files:**
- Create: standard `create-next-app` output in the repository root
- Preserve: `docs/superpowers/plans/2026-07-16-soloa-initialization.md`

**Interfaces:**
- Consumes: empty local workspace and the approved initialization options
- Produces: npm scripts `dev`, `build`, and `lint`

- [ ] Run `create-next-app` in the current directory with TypeScript, Tailwind CSS, ESLint, App Router, npm, no `src` directory, and the default import alias.
- [ ] Confirm `package.json` includes only the framework's standard runtime and development dependencies.
- [ ] Confirm the generated `.gitignore` excludes dependencies, build output, environment files, and common local artifacts.

### Task 2: Add project documentation

**Files:**
- Create: `docs/product-spec.md`
- Create: `docs/design-system.md`
- Modify: `README.md`

**Interfaces:**
- Consumes: approved product positioning, scope, constraints, and design principles
- Produces: stable product scope, design guidance, and repository onboarding instructions

- [ ] Write the product specification with positioning, users, problems, Phase 1 modules, exclusions, data approach, technical constraints, and future GitHub/Vercel readiness.
- [ ] Write the foundational design principles without defining pages or complex components.
- [ ] Replace the generic README with a concise Soloa overview, setup commands, scope guardrails, and document links.

### Task 3: Verify and commit

**Files:**
- Inspect: all tracked project files

**Interfaces:**
- Consumes: initialized project and documentation
- Produces: verified local scaffold and commit `chore: initialize Soloa project`

- [ ] Run `npm run lint` and require exit code 0.
- [ ] Run `npm run build` and require exit code 0.
- [ ] Start `npm run dev`, confirm the server reaches its ready state, then stop it.
- [ ] Initialize Git if needed, stage the scoped files, and create the first commit with the exact requested message.
- [ ] Confirm the commit, clean worktree, dependency list, and absence of remote Git configuration.
