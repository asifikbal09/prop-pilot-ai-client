<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

---

# PropPilot AI — Client Engineering & Design Guide

PropPilot AI is a Bangladesh real estate storefront, AI property advisor, and CRM frontend for residential and commercial properties across Dhaka, Chattogram, and Sylhet. It connects to the FastAPI backend in `../server` (`/api/v1`). See `REFERENCES.md` for all visual/UX reference sites, font sources, and skill links.

## 1. Locked Tech Stack

- **Framework**: Next.js 16 (App Router, TypeScript strict, Turbopack, `cacheComponents: true`)
- **Package Manager**: `pnpm` only (never mix `npm` or `yarn`)
- **Styling & UI**: Tailwind CSS v4 + `shadcn/ui` (**Base UI** primitives — use the `render` prop, never Radix `asChild`)
- **Animations**: `motion` (`motion/react`)
- **Icons**: `react-icons` (prefer `react-icons/fi` at consistent `16px`/`18px` sizing)
- **Server State & API**: Centralized `apiClient` (`src/lib/api/client.ts`) + `@tanstack/react-query`
- **Forms & Validation**: `react-hook-form` + `@hookform/resolvers` + `zod`
- **Toasts & Theme**: `sonner` + `next-themes` (Light & Dark mode supported)

## 2. Folder Structure (Feature-First)

```text
src/
├── app/                   # Next.js App Router routes & layouts
├── components/
│   ├── layout/            # Navbar, Footer, ThemeToggle
│   ├── providers/         # AppProviders (Theme, QueryClient, Sonner, 401 listener)
│   └── ui/                # shadcn/ui primitives (Base UI)
├── features/              # Mirrors server/app/modules/*
│   ├── admin/             # Admin CRM components (overview, properties, leads, followups, knowledge)
│   ├── auth/              # types, schemas, api, hooks, components (AuthGuard, AuthShell, forms)
│   ├── chat/              # types, api, hooks, AdvisorWorkspace
│   ├── followups/         # types, api, hooks
│   ├── health/            # types, api, hooks
│   ├── home/              # LandingPage
│   ├── knowledge/         # types, api, hooks, KnowledgeExplorer
│   ├── leads/             # types, schemas, api, hooks, InquiryForm, MyInquiriesSection
│   └── properties/        # types, api, hooks, PropertyCard, PropertiesCatalog, PropertyDetail
└── lib/
    ├── api/               # config.ts, token.ts, errors.ts, client.ts
    ├── format/            # currency.ts (BDT Crore/Lakh & sft), date.ts (formatDateTime)
    └── utils.ts           # cn()
```

## 3. Backend API Contract (`NEXT_PUBLIC_API_URL`)

- Default dev base URL: `http://localhost:8002/api/v1` (configured in `.env.local`, template in `.env.example`).
- **Always call the backend through `apiClient`** (`src/lib/api/client.ts`) — never scatter raw `fetch()` calls in components.
- **Auth**:
  - `POST /auth/login` uses FastAPI `OAuth2PasswordRequestForm` (`application/x-www-form-urlencoded` with `username` = email and `password`) via `apiClient.postForm(..., { skipAuth: true })`.
  - All other endpoints use JSON with `Authorization: Bearer <token>` injected automatically.
  - `GET /auth/me` via TanStack Query (`useCurrentUser`) is the single source of truth for session & `role` (`"user" | "admin"`).
  - Global `401` responses emit `AUTH_UNAUTHORIZED_EVENT`, clearing the token and `["auth", "me"]` cache.
- **Errors**: `parseFastApiError` normalizes both `{ detail: string }` and Pydantic 422 `{ detail: [{ loc, msg, type }] }` into `ApiError`.

## 4. Design System & Motion (`unslop`, `frontend-design`, `impeccable`, `taste-skill`, `emil-design-eng`, `animate`)

- **Palette**:
  - Light: Warm Alabaster `#F9F5EF`, Deep Emerald `#09221C`, Champagne Gold `#CFA564`, Ink `#0F1F1B`.
  - Dark: Obsidian-Emerald `#0B1412`, Elevated Emerald `#11201C`, Champagne Gold `#CFA564`, Ivory `#F5F1EA`.
- **Typography**:
  - `K Victor Trial` (`font-heading`, local font in `public/fonts/K Victor Trial/`) — large display headlines only, weights `400`–`500`, tight tracking (`-0.02em` to `-0.025em`).
  - `Vazirmatn` (`font-sans`, local font in `public/fonts/vazirmatn/`) — body copy, navigation, buttons, and data specs.
  - `Seaweed Script` (`font-script`) and `JetBrains Mono` (`font-mono`).
- **Craft Rules**:
  - Quiet chrome: hairline borders, 4px spacing scale, sentence case everywhere.
  - Use `tabular-nums` for all BDT prices, counts, and square-foot metrics.
  - Never add purple/neon gradients, colored glows, gradient text, emojis in UI, exclamation marks, `"Welcome back!"` greetings, tracked ALL-CAPS eyebrow labels, or decorative `01/02/03` numbering.
  - Keep motion restrained (`animate`, `choreograph`, `animation-performance`): one orchestrated load reveal, animate composite-only properties (`transform`, `opacity`), no looping `animate-pulse` on static UI, no `transition-all`, no bouncy card scaling, and keep interactive transitions interruptible.
  - Meet WCAG 2.2 AA basics (`web-design-guidelines`, `accessibility-engineering`): keyboard focus rings, >= 4.5:1 contrast, semantic landmarks, and zero layout shift (`fix-layout-shift`).

## 5. Engineering Standards (`ponytail` + `gravitas`)

- **Phased delivery**: Build one phase at a time and verify before moving to the next.
- **Smallest complete change**: Avoid speculative wrappers, duplicate state, or "for later" abstractions. Delete unused code when replacing it.
- **Strict TypeScript**: No `any`, no unsafe `as` casts, handle `undefined` explicitly.
- **Next.js 16 `cacheComponents`**: Never call `new Date()` or `Math.random()` directly during Client Component render; wrap `useSearchParams()` in `<Suspense>`.
- **Mandatory Verification Gate** (run after every code change before claiming completion):
  ```bash
  pnpm exec tsc --noEmit
  pnpm exec eslint . --max-warnings 0
  pnpm build
  ```
- Report what was actually verified and explicitly call out anything skipped (e.g., live browser or backend E2E checks).

## 6. Installed Project Skills (`.agents/skills/`)

Load the relevant skill before non-trivial work (and use `find-skills` / `using-agent-skills` when deciding):
- **Visual Design & Craft**: `unslop`, `frontend-design`, `impeccable`, `taste-skill`, `emil-design-eng`, `apple-design`, `baseline-ui`, `improve-ui`, `web-design-guidelines`, `shadcn`, `ui-skills-root`, `create-design-md`, `mobile-native`, `break-ui`
- **Motion & Transitions**: `animate`, `choreograph`, `animation-performance`, `fixing-motion-performance`, `interrupt-ui`, `gestures`, `react-view-transitions`, `review-animations`, `improve-animations`, `remove-animations`
- **3D & Media** *(when explicitly needed)*: `threejs-fundamentals`, `threejs-react-three-fiber`, `threejs-lighting`, `threejs-materials`, `threejs-performance`, `device-frames`, `photographing-software`
- **React, Quality & Engineering**: `react-best-practices`, `frontend-ui-engineering`, `api-and-interface-design`, `accessibility-engineering`, `fixing-accessibility`, `fixing-metadata`, `fix-layout-shift`, `performance-optimization`, `code-review`, `code-review-and-quality`, `code-simplification`, `debugging-and-error-recovery`, `test-driven-development`, `security-and-hardening`, `incremental-implementation`, `planning-and-task-breakdown`, `spec-driven-development`, `git-workflow-and-versioning`, `shipping-and-launch`
- **Core Reliability (global)**: `ponytail`, `gravitas`, `gravitas-typescript`
