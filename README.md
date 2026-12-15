# Akif Ejaz

Source for [akifejaz.dev](https://akifejaz.dev/). The site uses React and Vite. GitHub Pages serves pre-rendered HTML for every page, including the previous /home/ and /profile/ links.

## Local development

Use Node 22. Run `npm ci`, then `npm run dev`. To check a release, run `npm run build`, `npm test` and `npm run preview`.

## Editing

- Public contact links, credentials and original publication URLs live in `userConfig.js`.
- Edit `src/library.js` for writing, project descriptions and page metadata. The build generates the archive, RSS, JSON-LD, sitemap, robots and llms.txt from these entries.
- The public activity view fetches GitHub's unauthenticated search results and falls back to `src/activity.json`. The snapshot holds only titles, public links, dates and states.
- The original CV is in `public/cv/akifejaz.pdf`. The header uses a print of Akif’s camera SVG. Only the cropped WebP ships. About and social previews use his public GitHub photo. The three inline SVG illustrations in HomePage.jsx use the site’s theme colors.
- The theme switch remembers the reader's preference. Search is local. The site keeps the original GoatCounter analytics configuration.

## Board illustration

The homepage shows a custom schematic illustration of the [Banana Pi BPI-F3](https://docs.banana-pi.org/en/BPI-F3/BananaPi_BPI-F3). The accessible boot replay follows the [seL4 platform notes](https://docs.sel4.systems/Hardware/bananapi-f3.html) and ends with the serial result quoted in Akif’s article. It runs locally with illustrative timings. Reduced-motion readers go straight to the result.

## Deployment

Pushing to main runs the Pages workflow. It installs from the lockfile, produces the site, runs the checks and publishes only `dist/`. No API credentials are needed in the browser or during the build.
