# The Forbidden Vault

A no-upfront-cost static website for a faceless gothic digital product brand selling templates, journals, BookTok kits, worldbuilding tools, and social templates for indie authors and book readers.

## Tech Stack

- React
- Vite
- Tailwind CSS
- Static HTML/CSS/JS output
- No backend, database, paid API, or subscription required

## Local Setup

```bash
npm install
npm run dev
```

Open the local URL printed by Vite in your browser.

## Build

```bash
npm run build
```

The production-ready static files will be generated in `dist/`.

## Preview the Production Build

```bash
npm run preview
```

## Free Deployment Options

### Netlify
1. Push this repository to GitHub.
2. Create a free Netlify account.
3. Choose **Add new site → Import an existing project**.
4. Use these settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
5. Deploy.

### Vercel
1. Push this repository to GitHub.
2. Create a free Vercel account.
3. Import the repository.
4. Vercel should detect Vite automatically. If needed, set:
   - Build command: `npm run build`
   - Output directory: `dist`
5. Deploy.

### GitHub Pages
1. Push this repository to GitHub.
2. Run `npm run build` locally or set up a GitHub Actions workflow.
3. Publish the `dist/` folder using GitHub Pages.
4. If deploying under a subpath, update Vite's `base` setting before building.

## What to Customize Next

- Replace placeholder checkout links in `src/main.jsx` with real Payhip or Ko-fi product URLs. Search for `checkoutUrl` and paste your links there.
- Connect the freebie form to your email provider, or replace the form button with a hosted signup link.
- Replace `hello@example.com` in the footer with your contact email.
- Add product mockup images if you create them later.
- Update prices, product features, and copy in the `products` array in `src/main.jsx`.

## Content Files

- `content/marketing-plan.md` contains the full launch strategy.
- `content/product-descriptions.md` contains polished product copy.
- `content/freebie-copy.md` contains landing page copy and five follow-up emails.
