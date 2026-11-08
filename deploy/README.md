# Hosting & Deployment — Faro Systems

Status: DRAFTED 5 NOV 2026

## Purpose

Self-hosted, open-source, Docker-based hosting for client projects (the "quick-start" + integration work). Goal: hook clients ASAP without SaaS-only constraints.

## Platform

- **Coolify** — self-hosted PaaS (Apache-2.0). Primary.
  - Self-host on VPS (min 2 vCPU / 2 GB RAM / 10 GB disk; ERPNext needs more).
  - One-click services, Docker Compose (first-class), multi-server, S3 backups, previews, rollback.
- **Cloudron** — paid (~€15–22/mo + VPS), app store, SSO, email, backups, auto-updates; better for client handoff as managed.
- **Elestio / PikaPods** — managed options; demos/pilots with ~0 ops burden.
- **CapRover** — alternative if stability is preferred; ~346 templates, aging development.

## First vertical template: ERPNext (accounting + healthcare + fintech)

Location: `deploy/compose/erpnext.yaml` (Frappe stack: ERPNext v16 + Redis + MariaDB).

Notes:
- Min: 2 vCPU / 4 GB RAM (8 GB recommended); storage 40 GB SSD (100 GB advised).
- Official: `github.com/frappe/frappe_docker` — production compose pattern; DB port must stay private.
- First-run: `docker compose up -d`, then `create-site` bench command; admin credentials from env, change immediately.
- Pin versions (e.g., v16) — do not use `latest` in production.

## Standard procedure (per client)

1. Provision VPS / client-owned environment.
2. Deploy via Coolify (Docker Compose / Git).
3. Seed data / sample / migration.
4. Configure domain, HTTPS (Let's Encrypt), backups (S3), monitoring.
5. Deliver gap report → full engagement.

## Compliance / ops notes

- Back up DB + app data before upgrades.
- Keep backups encrypted; separate access from production creds.
- Document access, credentials rotation, incident path.
