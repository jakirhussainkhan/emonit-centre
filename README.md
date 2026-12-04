# Emonit Centre

Corporate portfolio website for Emonit Centre, built with React, Vite, Tailwind CSS, and Motion.

## Tech Stack

- **React 19** — UI library
- **Vite 8** — build tool and dev server
- **Tailwind CSS 4** — styling (via `@tailwindcss/vite`)
- **Motion 14** — animation
- **Web3Forms** — contact form delivery

## Local Development

```sh
npm install
cp .env.example .env.local
# edit .env.local and set VITE_WEB3FORMS_KEY
npm run dev
```

The Vite dev server runs at the URL printed in the terminal (default
`http://localhost:5173`).

### Environment Variables

| Variable | Description |
| --- | --- |
| `VITE_WEB3FORMS_KEY` | Public Web3Forms access key used by the contact form. |

`.env.local` is ignored by Git. Never commit real keys or credentials.

## Build

```sh
npm run build
```

Production files are written to `dist/`.

Preview the production build locally:

```sh
npm run preview
```

## Deployment

The site deploys automatically to Hostinger Premium Shared Hosting through
GitHub Actions on every push to `main`.

Workflow: `.github/workflows/deploy.yml`

1. Checks out the repository.
2. Installs Node.js 20 and runs `npm ci`.
3. Builds with `npm run build` (injecting `VITE_WEB3FORMS_KEY`).
4. Uploads the contents of `dist/` to the Hostinger server over FTP.

### Required GitHub Secrets

Add these under **Settings → Secrets and variables → Actions → New repository
secret**:

- `VITE_WEB3FORMS_KEY` — Web3Forms access key used by the contact form.
- `FTP_SERVER` — Hostinger FTP hostname (for example `ftp.emonitcentre.com` or the FTP IP address).
- `FTP_USERNAME` — Hostinger FTP username.
- `FTP_PASSWORD` — Hostinger FTP password.

> **Hosting path:** the workflow uploads to `/public_html/`, which assumes the
> domain root maps to that directory. If the site lives in a subdirectory on
> Hostinger, update `server-dir` in `.github/workflows/deploy.yml`.

## Pre-Launch Checklist

- [ ] Replace all placeholder data in `src/data/` with real business information.
- [ ] Change `status: 'placeholder'` to `status: 'final'` in all data modules and `siteData`.
- [ ] Add `public/og-image.jpg` (1200×630px) — referenced by the Open Graph and Twitter meta tags.
- [ ] Verify the contact form delivers to the real email address.
- [ ] Confirm the Web3Forms domain restriction allows `emonitcentre.com`.

## Scripts

```sh
npm run dev      # start the Vite dev server
npm run build    # build production files to dist/
npm run preview  # preview the production build
```

## Design tokens

Design tokens live in `src/styles/index.css` in the `:root` block (and are
mirrored into Tailwind's `@theme` so utilities like `bg-ink`, `text-accent`,
and `font-display` are generated).
