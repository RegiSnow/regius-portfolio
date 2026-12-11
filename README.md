# Regius Goodlive Portfolio

An App Router portfolio built with Next.js, React, TypeScript and Tailwind CSS.

## Development

```bash
npm install
npm run dev
```

## Checks and production

```bash
npm run typecheck
npm run lint
npm run build
npm run start
```

The production build uses Next.js Webpack mode for compatibility with restricted environments where Turbopack cannot open its local worker port.

## Project layout

- `app/` contains the page, root layout, global design tokens and portfolio icon.
- `components/` contains shared interface components, including responsive navigation.
- `prd` and `Portfolio Design UI Design.html` are preserved as project references. The previous design export was replaced at the user's request.

Portfolio content that needs confirmation is marked in the page. Add verified project details, education dates, credentials, contact information, professional profile links and an approved portrait before publishing.
