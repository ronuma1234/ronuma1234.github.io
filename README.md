# Robert Onuma — portfolio

A static Next.js site, deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

- Content: edit `app/data.ts` (hero proof figures, the four chapters, AI examples, skills, quotes). Page layout is in `app/page.tsx`, styles in `app/globals.css`, scroll/count-up motion in `app/Motion.tsx`.
- Case study screenshots: put sanitised images in `public/case-study/` and list them in `caseStudy.images` in `app/data.ts`; until then a "coming soon" panel shows.
- Illustrated portrait: hand-built SVG in `app/Portrait.tsx` (pass `glasses` to add glasses).
- Link preview image: `public/og.png` (1200×630). Favicon: `app/icon.svg`.
- Run locally: `npm install`, then `npm run dev` and open http://localhost:3000
- Build: `npm run build` writes the static site to `out/`.

## Publish steps (one time)

1. Install Git and the GitHub CLI: `brew install git gh` (or `xcode-select --install` for Git alone).
2. Sign in: `gh auth login` (GitHub.com, HTTPS, log in with a web browser).
3. From this folder:
   ```bash
   git init -b main
   git add .
   git commit -m "Portfolio site"
   gh repo create ronuma1234.github.io --public --source=. --push
   gh api -X POST repos/ronuma1234/ronuma1234.github.io/pages -f build_type=workflow
   gh workflow run deploy.yml
   ```
4. After about two minutes the site is live at https://ronuma1234.github.io/

Updating later: edit, then `git add . && git commit -m "Update" && git push`.
