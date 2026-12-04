# Portfolio

React 18 + Vite + Tailwind CSS v3 static portfolio.

## Run
```powershell
npm install
npm run dev
```

## Customize
- Search the repo for `[FILL IN` and replace every marker (`src/data/site.js`, `src/data/projects.js`).
- Add `public/profile.jpg` and five images in `public/projects/` named after each project slug (`.png`).
- Set `videoUrl` (https, YouTube embeds in a modal) and `repoUrl` per project.
- Set `resumeUrl` in `site.js` (e.g. `/resume.pdf`) to show the Resume button.

## Deploy (Vercel)
Import the repo, Framework preset **Vite**, build `npm run build`, output `dist`. `vercel.json` handles route rewrites and security headers.
