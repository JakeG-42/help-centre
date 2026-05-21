# Andersen EV Help Centre

Next.js, Payload CMS and Puck application for the Andersen EV Help Centre.

## Development

```bash
npm install
npm run dev
```

The public site runs from `/` and the Payload console runs from `/console`.

## Core Areas

- `src/app`: public routes, API routes and Payload console route group.
- `src/payload`: Payload collections, fields and Puck builder configuration.
- `src/components/help-centre`: Help Centre search, support panel and article feedback UI.
- `src/lib/help-centre`: article routing, article loading and analytics helpers.

## Verification

```bash
npm run lint
npm run build
```
