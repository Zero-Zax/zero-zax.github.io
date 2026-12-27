# Personal website

Zack Kingston's portfolio. One static page, built with Preact, Tailwind and Vite.

## Work on it

```
npm install
npm run dev
```

`npm run build` checks the types and writes the finished site to `dist/`.

## Change what it says

- **Projects:** `src/projects.ts`. Pictures go in `public/projects/`.
- **Name, intro, links and technologies:** `src/Home.tsx`.

## Put it live

Every push to `main` builds the site and deploys it to GitHub Pages
(`.github/workflows/deploy.yml`). In the repo's **Settings > Pages**, the source
has to be **GitHub Actions**, and the custom domain goes in the same place.
