# CLAUDE.md — Portfolio Rebrand

This file tells Claude Code what this project is, what we decided, and how to work on it.
Read it fully before making changes.

## 1. Goal

Rebrand Md. Al-Amin Sahed's personal portfolio into **one interactive, eye-catching site**.

- **One site for everyone.** No separate recruiter or business-owner versions.
- **Layered depth.** Every section shows a short, scannable summary first; depth sits behind
  "More details" (expandable cards, drawers or modals). Most visitors never click, so the
  summary layer must carry the value alone.
- **Eye-catching but calm.** Bold in the hero and one or two signature moments; calm, readable
  everywhere else. If everything moves, it looks like a template.

## 2. Current state (before rebrand)

- Next.js 14.2 (App Router), React 18, Tailwind CSS 3, TypeScript, next-themes (dark mode via class)
- Content lives in `utils/data/*.ts` (experience, projects, skills, blogs, recommendation, contacts)
- Sections in `app/components/*` rendered from `app/(homePage)/page.tsx`
- Animation/visual deps to retire: `react-reveal` (unmaintained), `animate.css`, `react-parallax`,
  `typewriter-effect`; icon libraries are duplicated (Font Awesome + Heroicons)
- Problem: `page.tsx` is `"use client"` and lazy-loads every section with `React.lazy`. That
  hurts first paint and SEO. The page should be a Server Component; only interactive pieces
  should be client components.
- Live site: https://alamin-sahed-portfolio.vercel.app/ (Vercel)

## 3. Tech decisions (decided — do not change without asking)

| Area | Decision |
|---|---|
| Framework | Upgrade to latest stable Next.js + React 19 (do this first, as its own step) |
| Styling | Tailwind CSS v4 (migrate from v3) + shadcn/ui as the base component layer |
| Signature visuals | **Hairline** (`@lucasmarkes/hairline`) — isometric line figures that react to the pointer |
| Extra sections | Free, open-source shadcn-compatible components (e.g. **Magic UI**), installed through the shadcn CLI/MCP. At most 3 in total (hero background, project bento/expandable cards, maybe contact). Check each component's license (MIT or similar). |
| Paid services | **None.** No paid services, no API keys, no paid tiers. Free + open-source only (Formspree's existing free form and Vercel Hobby stay as they are). |
| Motion | `motion` (Framer Motion) for expand/collapse, reveals and layout transitions |
| Icons | One library only: `lucide-react` |
| NOT used | Astryx (it's an app/admin design system and would make the site look like an internal tool) |
| Hosting | Vercel (existing project); work on the `rebrand` branch so each push gets a preview URL |

## 4. Design direction

Use the `frontend-design` skill for design decisions. Default concept unless Sahed picks another:

**"Control room."** Sahed builds fintech dashboards and runs 24/7 production monitoring for a
bank-critical payment system, so the site can feel like a calm, precise operations console:
- Dark first (near-black `#08090a`, which is Hairline's built-in dark plate) with a light mode
- One accent colour, used sparingly for status and live moments (avoid purple/blue gradients)
- A distinctive display typeface + clean UI sans + monospace for small labels and data
- Thin rules, grids and line work that echo the Hairline figures
- Signature detail: small "status" labels (e.g. `● live`, `uptime`, timestamps) used as section
  markers. Keep it tasteful; don't fake data or metrics.

Before building, propose 2–3 directions (this one plus alternatives) as small static previews
and let Sahed choose.

## 5. Page structure (target)

1. **Hero:** name, one-line positioning, role, and a Hairline **Terminal** figure. A subtle
   animated background (free shadcn-registry component or plain CSS/canvas) is allowed only if
   it doesn't fight the figure.
2. **Impact strip:** 3–4 honest numbers (years, products shipped, industries, modules built).
3. **Featured work:** 4–5 projects as cards. Each card shows: name, one-line outcome, role,
   stack chips, and one Hairline figure. "More details" expands to problem → what I built →
   key decisions → my part vs team → results.
4. **Production & reliability (SRE):** a short section about 24/7 NPSB operations. This is a real
   differentiator and is currently missing from the site.
5. **Experience timeline:** compact by default, expandable per role (Hairline **Branches** optional).
6. **Skills:** grouped by Core / Working knowledge / Familiar, not a wall of logos.
7. **Side projects:** Karigor AI, TapBite, and older personal projects (collapsed by default).
8. **Writing, recommendations, contact:** keep the existing Formspree contact form.

### Hairline figure mapping

| Section / project | Figure | Why |
|---|---|---|
| Hero | `Terminal` | Developer identity; rows lift as the pointer moves |
| NPSB SaaS Admin Dashboard | `Relay` | A path lights hop by hop through a hub, like a transaction routing between banks |
| Heidelberg Materials logistics | `Slow` | Crates riding a belt through a gate, like trucks through the plant gate |
| CEO360 analytics dashboard | `Plot` | Chart tabs that lift as the pointer moves |
| SMS Fraud Detection | `Padlock` or `Vault` | Security and blocking |
| Production & reliability (SRE) | `Cabinet` | A rack of blades, like servers |
| Karigor AI | `Hub` | Many channels around one hub |

Rules: one figure per featured project, at most about 6 on the page. Set `--hairline-plate` to the
section background in light mode. Never use a figure as decoration in dense text areas.

## 6. Content rules

**Sources, in order of priority:**
1. Facts in section 7 below (from Sahed directly)
2. Existing content in `utils/data/*.ts` and components

**Writing style:**
- Lead with outcomes and scope, then the tech. Short sentences, active voice.
- Summary layer: 1 line per project. Details layer: may reuse the existing long descriptions,
  but tighten them; they are currently very long.
- Never invent numbers, clients, metrics or testimonials. If a number would help but isn't
  known, leave a `TODO(Sahed): ...` comment and list it in your summary.
- Don't name client banks or partners beyond what is already public on the site, unless Sahed
  confirms. No internal terms (e.g. internal credit-path names, MCC codes, hostnames).
- Remove links to client login pages (e.g. `stl-paysync-admin.sslwireless.com/sign-in`,
  `heidelberg-automation-admin.sslwireless.com`). A recruiter only sees a login form, and the
  client may not want it linked. Ask Sahed before deleting.

## 7. Facts from Sahed (use these; correct the site where it disagrees, but flag every change)

**Identity**
- Md. Al-Amin Sahed (goes by Sahed), Dhaka, Bangladesh
- Senior Frontend Engineer at SSL Wireless (promoted to Senior in January 2026; joined December
  2023). Official HR designation: Senior Software Specialist, Engineering. → ASK which title to
  show; the site currently says "Senior Software Engineer".
- Mentors junior developers
- BSc in Computer Science & Engineering, Southeast University, Dhaka (2016–2020), CGPA 3.64/4,
  merit-based scholarship in 7 semesters
- LinkedIn: https://www.linkedin.com/in/md-al-amin-sahed/ · GitHub: https://github.com/alaminsahed

**Experience (verify against site)**
- SSL Wireless — Dec 2023 – present (Software Engineer → Senior from Jan 2026)
- SVAM Bangladesh Pvt. Ltd. (official employer name; Solutions department) — Software Engineer,
  Jun 2022 – Nov 2023. → The site says "SVAM International Inc., July 2022". FLAG.
- UniShopr — Junior Web Developer, 1 Jul 2021 – 20 Jun 2022, remote. → The site's impact strip
  says "In production since 2020". FLAG.

**Stack**
- Primary: React, Next.js, TypeScript, Redux, TanStack Query, Ant Design, Tailwind CSS
- Working knowledge: Node.js, NestJS (owns backend work in Node/NestJS), PostgreSQL, MySQL, Git,
  Vercel, Supabase
- → `skills.ts` is missing TypeScript, TanStack Query, Ant Design, PostgreSQL and Supabase, and
  still lists AngularJS/Bootstrap/Firebase as prominent. Update and regroup.

**Work to add or strengthen**
- **Production & reliability on NPSB (24/7, bank-critical):** production monitoring and alerting,
  incident response / on-call, transaction-failure debugging, deployment and release operations,
  log analysis and reporting. Also writing an SRE playbook and moving critical alerts to the
  Service Ops team. (Not on the site yet → new section.)
- **NPSB context:** SSL Wireless's NPSB client/gateway connects partner banks to Bangladesh
  Bank's national payment switch. Sahed's system is the gateway, not the national switch itself.
  Describe it accurately.
- **SMS scam screening:** Sahed integrated an LLM API into SSL Wireless's SMS service to screen
  English message bodies submitted by business clients and block scam messages before sending.
  (He integrated an LLM API; he did not build or train a model.) → The site's "SMS Fraud
  Detection" entry describes a frontend for an ML backend. ASK Sahed whether to add the LLM
  integration work to this entry.
- **STL PaySync (bank-statement reconciliation):** primary author of the admin frontend since
  2024; built the backend reconciliation/scoring logic and the org hierarchy feature in NestJS;
  works directly with STL's operations team. → The site's "Automated Distribution System" entry
  links to the PaySync admin but doesn't mention the reconciliation/scoring backend or org
  hierarchy. ASK how to present it.
- **Heidelberg project:** went live September 2026.
- **OTL ERP:** Sahed worked on the UI only. Make sure the entry doesn't claim more.
- **Karigor AI (side job, Jul 2025 – Jan 2026, another company's product):** AI customer-support
  SaaS for small businesses (WhatsApp, Messenger, Web) with AI bots and human-agent handoff.
  Integrated OpenAI/LLM APIs, real-time chat over WebSockets, Convex + Upstash. Present it as
  work he did for the company, not his own product.
- **TapBite (own side project):** QR digital menu + WhatsApp ordering SaaS for Bangladeshi
  restaurants. Next.js, Supabase, Vercel. MVP built. → ASK whether to feature it and get a link.

## 8. How to work

- Work in phases; finish and verify each before the next. Commit after each phase.
  1. Upgrade (Next/React/Tailwind) with the site visually unchanged
  2. Design direction (2–3 previews; Sahed picks one)
  3. Foundations (tokens, type, colour, layout, shadcn base)
  4. Sections, one at a time, starting with the hero and featured work
  5. Content pass (section 7; list every flag and TODO)
  6. Review: `/unslop`, web-design-guidelines audit, performance, mobile
- Use Playwright MCP to open `http://localhost:3003` and check every change visually at
  **375px, 768px and 1440px**, in **dark and light** mode.
- Ask before adding any new dependency that isn't listed in section 3.
- No paid services or API keys, ever. Don't suggest tools, components, fonts, image generators
  or APIs that need payment, sign-up keys or a paid tier. When unslop offers AI image
  generation (fal, Replicate, OpenAI images, etc.), decline it; use Hairline figures, CSS or
  real screenshots instead.
- Before adding a third-party component, say which one, where it comes from, its license, and why.

## 9. Quality bar

- Lighthouse ≥ 90 for Performance, Accessibility, Best Practices and SEO on mobile
- `prefers-reduced-motion` respected everywhere (Hairline already does; make our motion do the same)
- All interactive elements keyboard-accessible with visible focus; "More details" uses real
  buttons with `aria-expanded`
- Hairline figures only run in client components; SSR shows the reserved 5:4 box (no layout shift)
- No layout shift from fonts (use `next/font`)
- Proper metadata: title, description, Open Graph image, JSON-LD `Person` schema
- `npm run build` and `npm run lint` pass before every commit
