# Srinija & Brijesh — Wedding Invitation

A single-page wedding invite built with **Vite + React**, ready to host free on **GitHub Pages**.

All content (names, dates, events, venues, WhatsApp number) lives in the `CONFIG`
object at the top of `src/App.jsx`. Edit the text there and the whole site updates.

## Run locally

```bash
npm install      # first time only
npm run dev      # start dev server -> http://localhost:5173
```

## Build for production

```bash
npm run build    # outputs static files to dist/
npm run preview  # preview the production build locally
```

## Deploy to GitHub Pages

1. **Set the base path.** In `vite.config.js`, change `base` to match your repo name:
   `base: "/your-repo-name/"` (keep the leading and trailing slash).
2. Push this project to a GitHub repo (branch `main`).
3. In the repo: **Settings → Pages → Build and deployment → Source → GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` builds and publishes on every push to `main`.

Your site will be live at `https://<your-username>.github.io/<your-repo-name>/`.

> Deploying to a user site (`<username>.github.io`) or a custom domain? Set `base: "/"` instead.
