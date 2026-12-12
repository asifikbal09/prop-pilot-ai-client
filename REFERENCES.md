# PropPilot AI — Design, UX & Technical References

All visual, UX, backend, and skill references used to design and build the PropPilot AI client.

---

## 1. Real Estate Website References (Bangladesh)

### Shanta Holdings
- **URL**: https://shantaholdings.com/
- **Takeaways to adopt**:
  - Architectural luxury restraint, generous negative space, and quiet sticky header.
  - Light/Dark theme switch.
  - Clear buyer vs. landowner inquiry routing and Dhaka map context.
- **Pitfalls to avoid**:
  - Sparse project cards with only title + address (no price, `sft`, beds, or status).
  - Heavy/slow route transitions.

### The Premium Homes Ltd (TPHL)
- **Live URL**: https://the-premium-homes-ltd-client-site.vercel.app/projects
- **Source Repo**: https://github.com/asifikbal09/the-premium-homes-ltd-client-site
- **Takeaways to adopt**:
  - **Color palette**: Deep Emerald (`#09221C`), Champagne Gold (`#CFA564`), Warm Alabaster (`#F9F5EF`).
  - **Typography**: `K Victor Trial` (`public/fonts/K Victor Trial/`) for display headlines, `Vazirmatn` (`public/fonts/vazirmatn/`) for UI & body copy, `Seaweed Script` for optional accents.
  - **Card transparency**: Showing BDT Crore pricing, `sft`, configuration, and handover/building details right on cards.
  - **Interactive lead hook**: Mid-page interactive advisor/estimator section (adapted into PropPilot's live AI Property Advisor).
- **Pitfalls to avoid**:
  - Heavy unoptimized video/image payloads on a single listing page.
  - Long narrative paragraphs inside listing cards.
  - Auto-opened WhatsApp chat popup obstructing the viewport on load.

### bti (Building Technology & Ideas)
- **URL**: https://btibd.com/
- **Takeaways to adopt**:
  - **Bangladesh-native property taxonomy**: Dhaka & Chattogram neighborhoods (`Gulshan`, `Banani`, `Dhanmondi`, `Bashundhara R/A`, `Uttara`, `Mirpur DOHS`, `Khulshi`, etc.), `sft` size brackets, bedroom counts, and handover/availability status.
  - Clean multi-parameter property filtering.
- **Pitfalls to avoid**:
  - Intrusive full-screen promotional modal on first load.
  - Hiding BDT prices on property cards.

---

## 2. Backend API Reference

- **Local Path**: `../server` (`/run/media/asif-ikbal/Work_Drive/FastAPI/prop-pilot-ai/server`)
- **Repo**: https://github.com/asifikbal09/prop-pilot-ai-server
- **Default Dev Base URL**: `http://localhost:8002/api/v1` (Swagger: `http://localhost:8002/docs`)
- **Modules**: `health`, `auth` (`users`), `properties`, `leads`, `followups`, `knowledge` (hybrid `pgvector` RAG), `chat` (Gemini + 7 DB-backed tools).

---

## 3. Design, Motion & Engineering Skill Sources

Installed in `.agents/skills/`:
- **Unslop**: https://github.com/heydamir/unslop
- **Frontend Design**: https://agenticskills.io/skills/frontend-design (`anthropics/skills`)
- **Impeccable**: https://agenticskills.io/skills/impeccable (`pbakaus/impeccable`)
- **Taste Skill**: https://agenticskills.io/skills/taste-skill (`Leonxlnx/taste-skill`)
- **Animate & Emil Kowalski Skills**: https://agenticskills.io/skills/animate · https://agenticskills.io/skills/emilkowalski-skills (`emilkowalski/skills`)
- **UI Skills (`ibelick`)**: https://agenticskills.io/skills/ui-skills (`ibelick/skills`)
- **Web Design Guidelines, React Best Practices, React View Transitions**: https://agenticskills.io/skills/web-design-guidelines · https://agenticskills.io/skills/react-best-practices · https://agenticskills.io/skills/react-view-transitions (`vercel-labs/agent-skills`)
- **Find Skills**: https://agenticskills.io/skills/find-skills (`vercel-labs/skills`)
- **shadcn**: https://agenticskills.io/skills/shadcn (`shadcn-ui/ui`)
- **Three.js Skills**: https://agenticskills.io/skills/threejs-skills (`CloudAI-X/threejs-skills`)
- **Addy Agent Skills**: https://agenticskills.io/skills/addy-agent-skills (`addyosmani/agent-skills`)
- **Code Review**: https://agenticskills.io/skills/code-review (`getsentry/skills`)
