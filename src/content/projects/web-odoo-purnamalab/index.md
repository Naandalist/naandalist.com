---
name: 'Purnama Lab Odoo ERP'
description: 'A custom Odoo 19 Enterprise ERP built end-to-end around one company’s daily operations.'
longDescription:
  - 'Purnama Lab runs sales, warehouse, attendance, leave, finance requests, and marketing reporting on one Odoo 19 Enterprise system that I customized to match how the company actually works. The warehouse module replaced a Google Sheet app, and approvals that used to live in forms and paper now follow explicit roles inside Odoo.'
  - 'I am the solo fullstack developer on it, from the first commit: 14 custom addons in Python, XML, and OWL, the Docker setup, the CI pipeline, and the automated deploy to production.'
tags: ['Fullstack', 'Web']
type: ['Fullstack', 'ERP']
asset: '/static/projects/web-odoo-purnamalab.webp'
fallback: '/static/projects/web-odoo-purnamalab.webp'
date: 'October 2026'
updated: 2026-12-11
techStack: ['Odoo', 'Python', 'OWL', 'PostgreSQL', 'Docker', 'GitHub Actions']
category: 'Enterprise Resource Planning'
platforms: ['Web']
price: 'Internal'
---

Purnama Lab needed its daily work in one system instead of spread across spreadsheets, forms, and chat. I took [Odoo](https://www.odoo.com/) 19 Enterprise and customized it so the standard apps behave the way this company works, rather than asking the company to change its habits to fit the software.

![Purnama Lab Odoo home screen with the custom apps](./thumbnail-odoo-purnamlab.webp)

## My Role

I am the only developer, and I own the whole stack, requirements with the client, data model, backend, views and dashboards, tests, infrastructure, and releases. The work started in October 2026 and ships in small, planned changes. Every change starts as a written plan, then code, then tests, then a check in the browser before it goes out.

## What I Customized

The project is 14 custom addons layered on top of Odoo's own modules. I extend the standard models and views instead of forking them, so Odoo upgrades stay possible.

| Area | What it does for the client |
| --- | --- |
| Sales and quotations | Quotations show live stock availability, track issued PDFs, and print on the company letterhead. A missing item can raise a purchase request straight from the quote. |
| Warehouse | Replaces the old Google Sheet app. Receipts and deliveries follow first-expiry-first-out, lots carry expiry dates, and purchase requests go through approval. |
| CRM | Datetime activity deadlines, classification dropdowns, priority-based pipeline sorting, and meeting and presentation activity types. |
| Attendance | Check in and check out need a live photo and device location. One session per employee per day, with incomplete sessions flagged instead of silently closed, and audited manager corrections. |
| Leave | Annual leave, sick leave, and permission requests with one-level manager approval, a supporting-document rule, yearly allocations, and a printable form. |
| Finance requests | Trip budgets and reimbursements with receipt rules and a role-based approval chain through the General Manager to the Finance Director, ending in journal entries. |
| KPI dashboards | Live dashboards for sales executives and managers, marketing, and customer satisfaction, plus monthly, per-salesperson, per-sector, and per-province views. |
| Customer satisfaction | A public form sent after an order is paid and delivered, with an automatic reminder and complaint detection. |
| Social media | A content planner with per-platform results and follower growth on top of Odoo Social Marketing. |
| Internal guide | A Markdown user guide served inside Odoo at its own route, so staff find the SOPs next to the work. |

## Architecture

Odoo runs from a Docker image built in two targets: a development image with bind mounts and hot reload, and a production image that bakes in the Enterprise and custom addons. The Enterprise source comes from a private repository pinned to a verified commit, so every build uses exactly the same code. Locally, [PostgreSQL](https://www.postgresql.org/) runs in a container; in production Odoo talks to an external database server and runs multi-worker with a separate gevent process for websockets, so reports, cron jobs, and live updates do not block each other.

Most screens use Odoo's own views. Where the standard client falls short, such as the KPI dashboards and the warehouse dashboard, I wrote [OWL](https://github.com/odoo/owl) components that read live data from the models.

## Challenge: Approvals That Match Real Roles

Leave and finance requests look simple until you model who can approve what. The approval chain follows each employee's manager line up to the General Manager, who can act as a substitute, while nobody can approve their own request and a Time Off Officer loses the right to approve other people's leave. I encoded those rules on the server and covered them with tests, so a hidden button is never the only thing protecting an approval.

## Challenge: Safe Releases for a System People Rely On

Because staff use the system all day, I treat releases as a pipeline, not a copy step. Pull requests run Compose validation, a Python syntax check, and a sharded Odoo test suite that installs the custom addons on a fresh database. A required check fails if any shard is skipped or the total test count drops. Only after that does a push to `main` build the production image on [GitHub Actions](https://github.com/features/actions), publish it to a private registry, and deploy to the server by image digest, never by a moving tag. Production changes stay manual and confirmed one step at a time.

## Why It Matters

For the client, one system now holds the sales pipeline, the stock, the people, and the approvals, with dashboards that read the same live data. For me, it is a full ERP delivered alone: from requirements to code, tests, infrastructure, and release.
