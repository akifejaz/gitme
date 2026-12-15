# Akif Ejaz

[akifejaz.dev](https://akifejaz.dev/) is a React and Vite site. The production build renders every page as HTML so readers and crawlers can follow links before JavaScript loads.

## Local development

Use Node.js 22 and install the locked dependencies with `npm ci`. Run `npm run dev` while editing. To check the production output, run `npm run build`, then `npm test` and `npm run preview`.

## Content and assets

- Edit `userConfig.js` for contact details, credentials and publication links.
- Replace `public/cv/akifejaz.pdf` in place to keep existing CV links working. The footer, About page, search and Ask use the same URL.
- Edit `src/library.js` for projects, publications, archive categories and page metadata. The About page and social previews use `public/akif.jpg`.
- Search runs locally. Ask uses the site content in `src/ask.js` and can use an on-device model when one is available. Conversation history stays in the current browser tab.
- Contributions refresh from GitHub. The public snapshot in `src/activity.json` supplies the initial HTML and remains visible when the request fails.

## Publishing and search

Pushes to `main` run the GitHub Pages workflow. It installs dependencies, builds the site, runs the tests and publishes only `dist/`.

`scripts/render.mjs` renders the canonical routes and the older `/home/` and `/gitme/` aliases. `public/theme-init.js` preserves older bookmarked sections. `seo.config.js` generates page titles, descriptions, canonical links, structured data, the sitemap, robots.txt, RSS and llms.txt. Change the sources and rebuild to update these files.
