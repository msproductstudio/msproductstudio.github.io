# MS Product Studio

[msproductstudio.com](https://msproductstudio.com/) · [English](https://msproductstudio.com/en/)

Institutional site built with Next.js and exported as static files. Production runs on Cloudflare Workers Static Assets on the apex and www domains. GitHub hosts the source and validates builds.

## Content

- Edit projects, founder, professional timeline and contact in `src/studio-content.ts`. NationGG is featured as engineering work. Argos is a Studio product.
- The layout, academic work and email action live in `src/components/{Studio,Research,Contact}.tsx`. Research media are under `public/media`.
- Keep the operator's legal name, CNPJ and public contact in sync across both languages and the privacy pages. Keep personal contact details and the original résumé out of the export.
- Public routes are `/`, `/pt/`, `/en/`, `/privacidade/` and `/privacy/`. Fonts and brand artwork are served locally.

## Development and release

Use Ubuntu WSL and Node.js 24 in `/home/matheus/MSPRODUCTSTUDIO/portfolio`.

```sh
npm ci
npm run check
npm run build
npm run preview
```

Preview on port 3100. Check both languages, keyboard navigation, reduced motion, mobile widths, project links and the contact action. GitHub Actions checks the export on pull requests and on main.

Publish a verified build from the Studio Cloudflare account. Production deployment is manual. Keep credentials outside the repository.

```sh
npx wrangler@4.168.0 whoami
npx wrangler@4.168.0 deploy
```

Routes and static asset behavior are in `wrangler.jsonc`. Response headers are in `public/_headers`. Verify both HTTPS hostnames, the public routes, sitemap and a missing route after publishing. Use Cloudflare Workers deployment history for rollback.
