# Cyannova Cloud Website

Static, enterprise-grade marketing site for Cyannova Cloud built with Next.js (App Router), TypeScript, and Tailwind CSS.

## Local Development

1. Install dependencies:

```bash
npm install
```

2. Run the dev server:

```bash
npm run dev
```

Visit `http://localhost:3000`.

## Production Build

```bash
npm run build
npm run start
```

## Deploy to Vercel

1. Push this repo to GitHub (or connect your local folder).
2. Import the project in Vercel.
3. Use the default settings (Next.js detected automatically).
4. Deploy.

## Notes

- All site copy is centralized in `content/copy.ts`.
- Sitemap and robots are generated from `app/sitemap.ts` and `app/robots.ts`.
