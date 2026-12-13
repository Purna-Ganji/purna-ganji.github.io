# purna-ganji.github.io

Personal portfolio built with React and Vite, deployed to GitHub Pages.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
```

## Editing content

All text lives in `src/data/`. You should never need to touch the components to update the site.

| File | What it holds |
|---|---|
| `profile.js` | Name, headline, About text, email, LinkedIn, résumé path |
| `experience.js` | Jobs, education, poster presentations |
| `projects.js` | Featured case studies, smaller projects, GIS analyses, cartography gallery |
| `skills.js` | Skill groups |

A link set to `''` is hidden automatically. Any image that is missing shows a neutral placeholder, so the layout never breaks.

## Adding images and files

```
public/
  resume.pdf
  images/
    profile.jpg
    projects/   treasure-beach.jpg, xai-dashboard.jpg, people-group-explorer.jpg, ...
    maps/       choropleth.jpg, bivariate.jpg, kriging.jpg, ...
  posters/      (optional) poster PDFs, then set `file:` in experience.js
```

Copy the photos and map images from the old site into these folders, then match the file names in `src/data/projects.js`.

## Before publishing: check these

- `profile.js`: real email address and LinkedIn URL
- `projects.js`: the problem / data / method / result text for each featured project, and add a real metric where you have one (for example mAP or accuracy on a named split)
- `projects.js`: GitHub and live-demo links (People Group Explorer's Vercel URL)
- `experience.js`: bullet points for Compass Group and Lumon Solutions, and the Lumon start date

## Deploying

1. Back up the current site: on GitHub, create a branch named `old-site` from `main`.
2. Replace the contents of `main` with this project and push.
3. In the repository, go to **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.
4. Each push to `main` now builds and deploys automatically (`.github/workflows/deploy.yml`). Check progress on the **Actions** tab.

Project pages use hash links (`/#/project/treasure-beach-structure-mapping`), so they work on refresh and when shared.
