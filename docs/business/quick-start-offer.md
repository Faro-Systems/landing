# Open-Source Quick-Start Offer — Faro Systems

Status: DRAFTED 5 NOV 2026

## Concept

"Spin up the open-source tool that solves your problem in a sandbox, run a real workflow on your data, and get a clear gap/roadmap report."

The software is free/open-source; the value sold is **setup, hosting, configuration, integration and delivery**.

## Offer shape

- **Pilot fee:** fixed (e.g., USD 2,500–5,000 per vertical: accounting / healthcare / distribution / hospitality / financial services), or a "Discovery → Quick-Start" engagement.
- **Scope (typical 1–2 weeks):**
  1. Provision self-hosted stack (Coolify + OSS app) on a client-owned VPS.
  2. Seed with sample/representative data + their branding/config.
  3. Run a real workflow demo (e.g., accounting: invoice → reconciliation; clinic: scheduling → billing).
  4. Document gaps, risks, migration notes.
  5. Deliver gap/roadmap report + proposal for full build/integration.
- **Upsell:** full engagement — customization, integration with existing tools, PHP modernization, automation, reporting.

## Why this hooks clients fast

- Low financial commitment vs. custom build.
- Shows fit quickly with real tooling.
- Produces an artifact (gap report) that becomes the sales artifact.
- De-risked: no code needed for the pilot itself; mostly deployment + configuration.

## Hosting options to deploy

- Coolify (self-hosted PaaS) on a VPS — primary.
- Cloudron (app store / managed) — client-facing handoff option.
- Elestio/PikaPods — managed demos.

## Licensing / compliance notes

- GPL/AGPL (ERPNext, OpenEMR) → source-disclosure obligations when modified/served as network service.
- Odoo Community: key modules proprietary → don't resell Enterprise.
- Fineract: Apache-2.0. OpenEMR: GPL.
- Healthcare data: encryption, access control, backups, DPA; HIPAA only for US data.

---

See `industry-coverage.md` for vertical selection and beachhead sequencing.
