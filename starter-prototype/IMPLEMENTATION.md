# Implementation Roadmap

## Stage 0 — UI prototype (included)
Responsive UI, sample interactions, language/RTL demo and static Guide response.

## Stage 1 — Secure foundation
Choose stack and launch jurisdictions; implement identity/session lifecycle, server-side authorization, audit events, migrations, data classification/retention, CI and test fixtures.

## Stage 2 — Core member experience
Whole-life taxonomy, reviewed content model, search, preferences, goals/reflections, privacy boundaries and export/delete flows.

## Stage 3 — Guide with consent
Server-side model-provider abstraction, safety rules, grounded sources, output validation, provider-failure handling, explicit memory consent and user-visible memory ledger.

## Stage 4 — Community and experts
Circles/events, reporting/moderation, expert verification, booking/time-zone policies, cancellations and refunds.

## Stage 5 — Billing
Server-created checkout sessions, verified idempotent webhooks, subscription state machine, trials/cancellations/refunds and entitlement reconciliation. Separate display currency from settlement currency.

## Stage 6 — Production readiness
Threat model, privacy and accessibility reviews, localization review, penetration testing, backup/restore rehearsal, monitoring, incident response and rollback.

Definition of done: acceptance criteria mapped to tests; no secrets/private content in logs or source control; documented configuration, migrations, backup/restore and local development.
