# VeraWell

VeraWell is a Next.js storefront prototype for a European furniture DTC and B2B wholesale brand.

## Tech Stack

- Next.js 15 App Router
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
```

## Cloudflare Deployment

This project is configured for Cloudflare Workers through the OpenNext Cloudflare adapter.

```bash
npm run preview
npm run deploy
```

Cloudflare settings:

- Repository: `limbayme/verawell`
- Branch: `main`
- Deploy command: `npm run deploy`
- Worker name: `verawell`

The project keeps Next.js image optimization disabled because current product images are remote Unsplash URLs. For production, migrate product media to Cloudflare Images, R2, or a first-party CDN.
