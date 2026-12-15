# Akif Ejaz

Source for [akifejaz.dev](https://akifejaz.dev/). The site uses React and Vite. GitHub Pages serves pre-rendered HTML for every page, including the previous /home/ and /profile/ links.

## Local development

Use Node 22. Run `npm ci`, then `npm run dev`. To check a release, run `npm run build`, `npm test` and `npm run preview`.

## Editing

- Public contact links, credentials and original publication URLs live in `userConfig.js`.
- Edit `src/library.js` for writing, project descriptions and page metadata. The build generates the archive, RSS, JSON-LD, sitemap, robots and llms.txt from these entries.
- The public activity view fetches GitHub's unauthenticated search results and falls back to `src/activity.json`. The snapshot holds only titles, public links, dates and states.
- The original CV is in `public/cv/akifejaz.pdf`. The headshot comes from Akif's public GitHub profile. The portrait illustration and spot drawings were generated specifically for this site.
- The theme switch remembers the reader's preference. Search is local. The site keeps the original GoatCounter analytics configuration.

## Deployment

Pushing to main runs the Pages workflow. It installs from the lockfile, produces the site, runs the checks and publishes only `dist/`. No API credentials are needed in the browser or during the build.
