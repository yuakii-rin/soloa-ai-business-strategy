# Soloa

Soloa is an AI-assisted business launch product for low-budget solo founders, independent creators, and one-person companies. It helps users move from an early idea toward a practical first launch and validation plan while keeping decisions in the founder's hands.

This repository currently contains the Phase 1 project foundation. Business modules and simulated AI behavior have not been implemented.

## Tech stack

- Next.js with App Router
- TypeScript
- Tailwind CSS
- ESLint
- Local JSON for future demo data
- `localStorage` for future user-entered data

No backend, database, authentication, paid API, AI SDK, or third-party service integration is included.

## Product language

Soloa is designed for Chinese-speaking users with an international product language:

- Navigation, page titles, section titles, field names, and core terminology use English.
- Explanations, guidance, prompts, errors, empty states, and analysis conclusions use Chinese.
- The interface does not duplicate full paragraphs through line-by-line translation.

## Local development

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

Quality checks:

```bash
npm run lint
npm run build
```

## Phase 1 scope

The planned English navigation is limited to:

- Home
- Explore
- Path
- Brand
- Launch

These modules are documented but are not yet implemented. Content and Learn are outside Phase 1.

## Project structure

```text
app/                  Existing Next.js App Router entry
components/           Shared interface components
constants/            Shared product constants
data/demo/            Future local demo data
features/              Phase 1 module boundaries
  home/
  explore/
  path/
  brand/
  launch/
hooks/                 Shared React hooks
lib/                   Framework-independent utilities
types/                 Shared TypeScript types
docs/                  Product and design documentation
```

The project intentionally keeps the existing root-level `app` structure and is not migrated into `src`.

## Documentation

- [Product vision](docs/01-product-vision.md)
- [Product specification](docs/02-product-spec.md)
- [Information architecture](docs/03-information-architecture.md)
- [Design system](docs/04-design-system.md)
- [Product principles](docs/05-product-principles.md)

## Future delivery

The project structure is intended to support later GitHub repository management and Vercel deployment. This initialization phase does not create a remote repository or deploy the application.
