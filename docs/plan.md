# Faro Systems — Working Plan

Status: FINAL (consolidated from discussion history, 5 Nov 2026)

## Locked decisions

- **Brand:** keep **Faro Systems**. Redesign during Astro migration; lean into *faro = lighthouse* (clarity, guidance, safe passage — fits Caribbean maritime heritage).
- **Team:** brother = accountant, friend = nurse (Switzerland); user = senior software engineer. Capability-based team story; **no personal names published yet**.
- **Legal entity:** not decided → site/privacy copy stays entity-neutral and honest ("being established").
- **Languages:** English, Spanish, Papiamentu, French at launch; all locales **prefixed** (`/en/`, `/es/`, `/pap/`, `/fr/`), `/` → `/en/`.
- **Domain:** recommend **`farosystems.io`** (RDAP-verified available; `faro.systems`, `farosystems.com`, `faro.software`, `faro.do`, `farosystems.do`, `faro.tech` taken).
- **Forms:** Cloudflare Pages + Astro API routes → Resend + Turnstile; graceful fallback while unconfigured.
- **Hosting stack (decided this session):** Coolify (primary, self-hosted PaaS) on a VPS; Cloudron as client-facing/managed app store option; Elestio/PikaPods for demos.
- **Case studies:** personal/open-source projects, honest labels (CaribRide, AkiTinKo, Siegu, Phanalist).
- **Industries:** 5 Tier-1 verticals only.

## Design direction (redesign)

- Palette: sea ink `#132e38`, teal `#147c70`, sand `#f7f7f2`, mango `#f2ba62`, coral `#e5755c`.
- Logo: evolve circle mark into subtle **lighthouse beam / beacon** motif; keep `FARO / SYSTEMS` lockup.
- Type: optionally self-host display face (Space Grotesk/Sora) + Inter body; else keep Inter (lightweight).
- Motifs: abstract system-flow diagrams + maritime lines/beams; no stock-photo clichés.
- Deliverables: `docs/design/brand-guide.md`, `docs/design/page-wireframes.md`.

## Information architecture

Nav: **Services · Industries ▾ · Case studies · Insights · Careers · About** + Contact CTA.

Pages:
- `/en/` (default), `/es/`, `/pap/`, `/fr/`
- careers, insights, privacy, about, case-studies (English content first; locale mirrors for others)
- `/industries/`, `/industries/{accounting,healthcare,distribution,hospitality,financial-services}`
- `/api/contact`, `/api/apply`

## Astro implementation

- `src/layouts/BaseLayout.astro`; `src/components/{Header,Footer,SEO,ChatWidget}.astro`.
- `src/i18n/{en,es,pap,fr}.ts` + `src/content/` long-form per locale.
- `src/styles/global.css` (ported from current `styles.css`).
- `public/` assets, `robots.txt`, `_redirects`.
- SEO: canonical, hreflang, sitemap, JSON-LD.
- `@astrojs/cloudflare`; static pages + SSR API routes.
- Redesign during migration; git baseline first; visual parity at each step.

## Business docs

- `docs/business/industry-coverage.md` (matrix, verticals, beachhead, caveats).
- `docs/business/quick-start-offer.md` (open-source quick-start pilot).
- Updates: `one-pager.md`, `service-catalog.md`, `ideal-customer-profile.md`, `go-to-market.md`.

## Phases

0. Git baseline → Astro scaffold → redesign first pages (EN) with visual QA.
1. i18n infra → ES/PAP/FR for existing pages.
2. Business docs.
3. New pages (industries ×5, case studies, about) EN → translate.
4. Launch-readiness: forms, SEO, privacy, deploy `farosystems.io`.
5. QA + ops.

## Industry coverage (researched this session)

Tier 1: Accounting/finance, Healthcare/clinics, Retail/distribution, Hospitality/tourism, Financial services (credit unions).
Tier 2: Professional services, Real estate, Education, Telecom/ISP, Light manufacturing, NGOs.
Long-term: Government/utilities, Energy/mining, Agriculture.

## Open-source hosting / quick-start stack

- Coolify (primary PaaS), Cloudron (agency-managed), Dokploy (Swarm), CapRover (old catalog), Elestio/PikaPods (managed demos).
- Industry apps: ERPNext (accounting/healthcare), OpenEMR (clinics), Odoo (ERP), InvenTree, QloApps/HotelDruid (hospitality), Fineract (financial services), etc.
- Playbook: Open-Source Quick-Start pilot → host client-owned → upsell integration/customization.
- Caveats: GPL/AGPL licensing, healthcare data compliance.

## Risks

- Redesign + refactor together → high risk; mitigate with baseline + per-page QA.
- 4-language long-form content large; PAP/FR need founder review.
- Coolify 2GB RAM min; ERPNext needs 4GB/8GB; OpenEMR + MySQL.

## Next actions (build)

1. Write docs/plan.md (this file) ✔ in progress.
2. Write docs/business/industry-coverage.md.
3. Write docs/business/quick-start-offer.md.
4. Write deploy/README.md + deploy/compose/erpnext.yaml.
5. Then: scaffold Astro Phase 0.

Let me now write the four files.</think>Saving the plan and adding the promised docs now.<tool_call>write<arg_key>content</arg_key><arg_value># Faro Systems — Working Plan

Status: FINAL (consolidated 5 Nov 2026)

## Locked decisions

- **Brand:** keep **Faro Systems**. Redesign during Astro migration; lean into *faro = lighthouse*.
- **Team:** capability-based (engineering + accounting + healthcare); **no public names** yet.
- **Legal entity:** not decided → entity-neutral, honest site copy.
- **Languages:** EN, ES, Papiamentu, French at launch; **all prefixed** (`/en/`, `/es/`, `/pap/`, `/fr/`), `/` → `/en/`.
- **Domain:** recommend **`farosystems.io`** (available).
- **Forms:** Cloudflare Pages + Astro API routes → Resend + Turnstile; fallback when unconfigured.
- **Hosting stack:** **Coolify** (primary PaaS, self-hosted on VPS) + **Cloudron** (managed/app-store option) + Elestio/PikaPods (managed demos).
- **Case studies:** personal/open-source projects, honest labels.
- **Industries:** 5 Tier-1 verticals only.

## Design direction (redesign)

- Palette: sea ink `#132e38`, teal `#147c70`, sand `#f7f7f2`, mango `#f2ba62`, coral `#e5755c`.
- Logo: lighthouse beam/beacon motif; keep `FARO / SYSTEMS` lockup.
- Type: optional self-host display face + Inter body; else keep Inter.
- Deliverables: `docs/design/brand-guide.md`, `docs/design/page-wireframes.md`.

## Information architecture

Nav: **Services · Industries ▾ · Case studies · Insights · Careers · About** + Contact CTA.

Pages: home, careers, insights, privacy, about, case-studies; `/industries/` + 5 vertical pages; `/api/contact`, `/api/apply`.

## Astro implementation

- `src/layouts/BaseLayout.astro`, `src/components/{Header,Footer,SEO,ChatWidget}.astro`.
- `src/i18n/{en,es,pap,fr}.ts` + `src/content/`.
- `src/styles/global.css` (ported from `styles.css`).
- `public/`, `robots.txt`, `_redirects`.
- SEO: canonical, hreflang, sitemap, JSON-LD. Adapter: `@astrojs/cloudflare`; static + SSR.
- Design during migration; git baseline first; visual QA per step.

## Business docs

- `docs/business/industry-coverage.md`
- `docs/business/quick-start-offer.md`
- Updates: `one-pager.md`, `service-catalog.md`, `ideal-customer-profile.md`, `go-to-market.md`.

## Phases

0. Git baseline → Astro scaffold → redesign first pages (EN) with visual QA.
1. i18n infra → ES/PAP/FR.
2. Business docs.
3. New pages (industries ×5, case studies, about) EN → translate.
4. Launch-readiness: forms, SEO, privacy, deploy, domain.
5. QA + ops.

## Industry coverage (researched 5 Nov 2026)

Tier 1: Accounting/finance, Healthcare/clinics, Retail/distribution, Hospitality/tourism, Financial services.
Tier 2: Professional services, Real estate, Education, Telecom/ISP, Light manufacturing, NGOs.
Long-term: Government/utilities, Energy/mining, Agriculture.

## Open-source hosting / quick-start stack (decided)

- Coolify (primary), Cloudron (managed), Dokploy, CapRover, Elestio/PikaPods (managed demos).
- Apps: ERPNext (accounting/healthcare), OpenEMR (clinics), Odoo, InvenTree, QloApps/HotelDruid, Fineract, etc.
- Playbook: Open-Source Quick-Start pilot → client-owned hosting → upsell integration/customization.
- Caveats: GPL/AGPL licensing, healthcare compliance.

## Risks

- Redesign + refactor together → high risk; mitigate via baseline + per-page QA.
- 4-language content large; PAP/FR founder review.
- Coolify min 2GB RAM; ERPNext 4–8GB.

## Next actions

1. ✔ `docs/plan.md` saved.
2. Write `docs/business/industry-coverage.md`.
3. Write `docs/business/quick-start-offer.md`.
4. Write `deploy/README.md` + `deploy/compose/erpnext.yaml`.
5. Then Phase 0 (Astro).
