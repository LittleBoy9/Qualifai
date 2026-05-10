# CODEX

## Project

Qualifai is an early-stage product prototype for an inbound qualification agent focused on dental clinics.

The current repository is a monorepo with four parts:

- `apps/web`: SvelteKit website and demo experience
- `apps/widget`: Preact widget prototype
- `apps/api`: Hono API starter
- `packages/db`: shared Drizzle schema package

The current best demo is the Svelte website in `apps/web`.

---

## Product Direction

Qualifai is not meant to be a generic AI website chatbot.

The intended product is:

- a vertical-specific inbound qualification agent
- built first for dental clinics
- focused on high-intent consult flows such as implants, Invisalign, and cosmetic treatments
- optimized for qualification, routing, and booking rather than generic conversation

The core user outcome is:

- fewer missed website leads
- faster first response
- more qualified consults

---

## Current State

The repo currently contains a polished demo website and a scripted chat flow.

Important:

- the website demo is real UI
- the chat experience is real UI
- the qualification flow is currently scripted
- no actual AI model is being called yet
- no backend lead persistence is wired to the demo flow yet

That means the current chat should be treated as a frontend prototype, not as production AI behavior.

---

## What Exists Today

### `apps/web`

This is the strongest surface in the repo right now.

It includes:

- a realistic dental clinic homepage demo
- a floating consult chat
- a multi-step qualification flow
- auto-scroll behavior in chat
- Playwright coverage for the demo qualification path

The main demo chat lives in:

- `apps/web/src/lib/components/DemoChat.svelte`

### `apps/widget`

This is a lightweight standalone widget prototype built with Preact.

It is currently useful as a technical sandbox for the eventual embeddable widget, but it is less complete than the Svelte website demo.

### `apps/api`

This is a starter Hono service.

It currently exposes:

- `GET /`
- `POST /chat/start`

The API is not yet connected to the Svelte demo chat in a meaningful way.

### `packages/db`

This contains the first shared schema definition for leads.

Current schema direction includes fields such as:

- clinic ID
- patient name
- contact details
- treatment interest
- qualification summary

---

## AI Status

There is currently no real AI integration in the repository.

Specifically:

- no LLM call is made from the website chat
- no prompt orchestration exists yet
- no structured extraction pipeline exists yet
- no conversation memory exists yet
- no agent logic exists yet

The current summary message in the demo chat is generated from deterministic frontend state.

Do not describe the current implementation as AI-powered in technical documentation.

It is acceptable to describe the current implementation as:

- a product demo
- a qualification flow prototype
- a frontend simulation of the intended assistant behavior

---

## Recommended Next Build Order

The correct next steps are:

1. Move chat state and lead state into `apps/api`
2. Define a structured lead model for treatment, urgency, insurance, timing, and contact details
3. Add real AI response generation in the API
4. Keep extraction and conversation state separate from presentation state
5. Persist leads in the database
6. Add a clear handoff output for staff
7. Only after that, connect calendar booking and CRM integrations

This ordering matters. Do not start with broad agent features or generic chatbot behavior.

---

## Implementation Principles

When working in this repo, keep these constraints in mind:

- optimize for fast, lightweight delivery
- preserve the vertical focus on dental consult qualification
- avoid turning the product into a generic support bot
- prefer structured data capture over open-ended chat whenever possible
- treat lead routing and booking readiness as first-class outcomes
- keep frontend demos honest about what is simulated versus real

For UX:

- the site should feel like a believable clinic website
- the chat should feel fast and guided
- mobile behavior matters
- longer chat flows should always preserve visibility of the latest message

For architecture:

- `apps/web` should stay focused on presentation and demo UX
- AI and orchestration logic should live in `apps/api`
- shared types and schemas should move into reusable packages as the system matures

---

## Local Commands

From the repo root:

```bash
npm install
```

Run the website demo:

```bash
npm run dev:web
```

Run the widget prototype:

```bash
npm run dev:widget
```

Run the API:

```bash
npm run dev:api
```

Run workspace checks:

```bash
npm run check
```

Run widget Playwright test:

```bash
npm run test:e2e
```

Run website demo Playwright test:

```bash
npm run test:e2e:web
```

---

## Testing Notes

Current automated coverage is focused on browser-level demo validation.

What is covered now:

- widget open behavior
- demo website qualification flow

What is not covered yet:

- API business logic
- AI behavior
- persistence
- booking integrations
- failure recovery flows

As the backend becomes real, add:

- unit tests for extraction and routing logic
- integration tests for API conversation steps
- end-to-end tests for lead creation and handoff

---

## Definition Of "Real AI" For This Repo

This repo should only be described as using AI once the following are true:

- chat requests are sent to a model through the API
- the model response affects the next assistant reply
- structured lead fields are extracted from conversation state
- the result is persisted or handed off in a usable operational format

Until then, this repo is a strong demo, not a finished AI product.
