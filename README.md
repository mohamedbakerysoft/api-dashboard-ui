# API Dashboard UI

A polished developer-tooling dashboard built with Next.js, React, and TypeScript. The demo focuses on the workflows an API customer uses every day: composing requests, inspecting responses, reviewing usage, and managing credentials safely.

> This is a public portfolio/demo repository. Production client work is kept private for confidentiality.

## What hiring managers should review

- Component boundaries and typed mock domain models
- Request-builder interaction design
- Structured JSON response viewer
- Loading, empty, error, and success states
- Responsive dashboard layout and accessible controls
- API-key UX that never stores or exposes real credentials

## Screens

- Request builder with method, endpoint, query, and run controls
- Response panel with status, latency, headers, and formatted JSON
- Usage-log table with filters and empty states
- Mock API-key management with masked values

## Screenshots

> Add final screenshots after deployment.

| Request builder | Usage logs | API keys |
|---|---|---|
| `docs/screenshots/request-builder.png` | `docs/screenshots/usage-logs.png` | `docs/screenshots/api-keys.png` |

## Setup

```bash
cp .env.example .env.local
npm install
npm run dev
```

Open `http://localhost:3000`. All data is local mock data; the project makes no external API calls.

## Quality checks

```bash
npm run typecheck
npm run build
```

The ready-to-enable CI definition is in `.github/workflow-examples/ci.yml`. Move it to
`.github/workflows/ci.yml` to activate GitHub Actions.

## License

MIT
