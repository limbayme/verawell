# VeraWell

VeraWell is a Next.js storefront prototype for a European furniture DTC and B2B wholesale brand.

## Tech Stack

- Next.js 14 App Router
- React 18
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React icons

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production Build

```bash
npm run build
npm start
```

## Cloudflare Deployment

Recommended production path: deploy the Next.js application to Cloudflare Workers using the Cloudflare OpenNext adapter.

For a pure static version, configure Next.js static export and deploy the generated `out` directory to Cloudflare Pages.
