import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// ┌──────────────────────────────────────────────────────────────────────┐
// │  IMPORTANT — GitHub Pages base path                                   │
// │                                                                      │
// │  For a PROJECT site (https://<username>.github.io/<repo>/) the base  │
// │  MUST equal "/<your-repo-name>/" (leading + trailing slash).          │
// │                                                                      │
// │  👉 Change "wedding-invite" below to your actual repository name.     │
// │     e.g. if your repo is github.com/brijesh/our-wedding  ->           │
// │          base: "/our-wedding/"                                        │
// │                                                                      │
// │  If you deploy to a USER site (repo named <username>.github.io) or a  │
// │  custom domain, set base to "/" instead.                             │
// └──────────────────────────────────────────────────────────────────────┘
export default defineConfig({
  plugins: [react()],
  base: "/wedding-invite/",
});
