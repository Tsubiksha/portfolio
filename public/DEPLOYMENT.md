# Deployment Guide

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

The optimized static output is generated in `dist/`.

## Deploy

Deploy the `dist/` folder to Vercel, Netlify, GitHub Pages, Cloudflare Pages, or any static hosting provider.

## Editable Items

- Update exact social URLs and phone/email in `src/utils/contact.ts`.
- Replace `public/resume.pdf` with the final resume file when available.
- Project GitHub and demo URLs live in `src/data/portfolio.ts`.
