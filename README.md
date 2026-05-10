# Qualifai

Monorepo for the Qualifai MVP.

## Apps

- `apps/web`: SvelteKit app for the marketing site and dashboard
- `apps/widget`: Preact embeddable website widget
- `apps/api`: Hono API for chat, lead capture, and integrations
- `packages/db`: shared schema and database utilities

## Why this stack

- `SvelteKit`: small bundles, fast SSR, clean full-stack app model
- `Preact`: tiny widget runtime for third-party embeds
- `Hono`: very small API framework with Cloudflare Workers support
- `Drizzle`: typed schema layer without heavy ORM overhead

## Next step

Install dependencies from the repo root:

```bash
npm install
```

Then run one surface at a time:

```bash
npm run dev:web
npm run dev:widget
npm run dev:api
```

